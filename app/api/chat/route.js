import { NextResponse } from "next/server";
import {
  buildSystemPrompt,
  detectIntent,
  keepVerifiedLinks,
} from "@/lib/arsalanAIServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ---------- limits ---------- */
const REQUESTS_PER_WINDOW = 8;
const WINDOW_MS = 60_000;
const MAX_BODY_CHARS = 40_000;
const MAX_MESSAGES = 12;
const MAX_USER_CHARS = 1_000;
const MAX_ASSISTANT_CHARS = 6_000;
const TIMEOUT_MS = 20_000;
const DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai";
const DEFAULT_MODEL = "gemini-3.8-flash"; // used only if LLM_MODEL / GEMINI_MODEL are not set
const FALLBACK_MODEL = "gemini-3.5-flash-lite"; // retried once if the main model returns 503

const requestsByAddress = new Map();

function isRateLimited(address) {
  const now = Date.now();
  const recent = (requestsByAddress.get(address) || []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );
  if (recent.length >= REQUESTS_PER_WINDOW) {
    requestsByAddress.set(address, recent);
    return true;
  }
  recent.push(now);
  requestsByAddress.set(address, recent);

  if (requestsByAddress.size > 5_000) {
    for (const [key, stamps] of requestsByAddress) {
      if (!stamps.some((timestamp) => now - timestamp < WINDOW_MS)) {
        requestsByAddress.delete(key);
      }
    }
    if (requestsByAddress.size > 5_000) {
      requestsByAddress.delete(requestsByAddress.keys().next().value);
    }
  }
  return false;
}

function getConfig() {
  // LLM_* names are preferred; the older GEMINI_* names keep working.
  const apiKey = process.env.LLM_API_KEY || process.env.GEMINI_API_KEY;
  const configuredModel =
    process.env.LLM_MODEL || process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const model =
    configuredModel === "gemini-3.5-flash"
      ? FALLBACK_MODEL
      : configuredModel;
  const baseUrl = (
    process.env.LLM_BASE_URL || process.env.GEMINI_BASE_URL || DEFAULT_BASE_URL
  ).replace(/\/+$/, "");
  return { apiKey, model, baseUrl };
}

function fail(status, code, error, extra = {}) {
  return NextResponse.json({ error, code, fallback: true, ...extra }, { status });
}

function validateMessages(input) {
  if (!Array.isArray(input) || input.length < 1 || input.length > MAX_MESSAGES) {
    return null;
  }
  const messages = input.map((message) => ({
    role: message?.role,
    content: typeof message?.content === "string" ? message.content.trim() : "",
  }));
  const valid = messages.every(
    (message) =>
      (message.role === "user" || message.role === "assistant") &&
      message.content.length > 0 &&
      message.content.length <=
        (message.role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS),
  );
  if (!valid || messages[messages.length - 1].role !== "user") return null;
  return messages;
}

// Lets the chat UI show "Online" only when the service is configured.
// It does not call the AI provider.
export async function GET() {
  const { apiKey } = getConfig();
  return NextResponse.json({ available: Boolean(apiKey) });
}

export async function POST(request) {
  const address = (
    request.headers.get("x-vercel-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  ).slice(0, 100);

  if (isRateLimited(address)) {
    return fail(429, "rate_limited", "Too many messages. Please wait a minute and try again.");
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_CHARS) {
    return fail(413, "too_large", "Your message is too long. Please shorten it and try again.");
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return fail(400, "bad_request", "Unable to read the request.");
  }
  if (rawBody.length > MAX_BODY_CHARS) {
    return fail(413, "too_large", "Your message is too long. Please shorten it and try again.");
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return fail(400, "bad_request", "The request must contain valid JSON.");
  }

  const messages = validateMessages(body?.messages);
  if (!messages) {
    return fail(
      400,
      "bad_request",
      `Please send a valid message of up to ${MAX_USER_CHARS} characters.`,
    );
  }

  const { apiKey, model, baseUrl } = getConfig();
  if (!apiKey) {
    console.error("[arsalan-ai] LLM_API_KEY (or GEMINI_API_KEY) is not set.");
    return fail(
      503,
      "not_configured",
      "Arsalan AI isn't available right now. You can still browse the projects or contact Arsalan directly.",
    );
  }

  const { projectIds, showCta } = detectIntent(messages[messages.length - 1].content);
  const system = buildSystemPrompt({ projectIds, showCta });

  const requestCompletion = (requestedModel) =>
    fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: requestedModel,
        temperature: 0.3,
        max_tokens: 1_000,
        messages: [{ role: "system", content: system }, ...messages],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });

  try {
    let upstream = await requestCompletion(model);
    let usedModel = model;
    if (upstream.status === 503 && model !== FALLBACK_MODEL) {
      console.warn(`[arsalan-ai] ${model} is overloaded; retrying with ${FALLBACK_MODEL}.`);
      upstream = await requestCompletion(FALLBACK_MODEL);
      usedModel = FALLBACK_MODEL;
    }

    if (!upstream.ok) {
      const providerBody = await upstream.text().catch(() => "");
      let providerMessage = providerBody.slice(0, 500);
      try {
        const parsed = JSON.parse(providerBody);
        if (typeof parsed?.error?.message === "string") {
          providerMessage = parsed.error.message.slice(0, 500);
        }
      } catch {
        /* keep raw text */
      }
      // Details go to server logs only (the API key is never logged).
      console.error("[arsalan-ai] provider error", {
        model: usedModel,
        httpStatus: upstream.status,
        message: providerMessage,
      });

      const diagnostic =
        process.env.NODE_ENV === "development"
          ? { diagnostic: { providerStatus: upstream.status, message: providerMessage } }
          : {};

      if (upstream.status === 429) {
        return fail(
          429,
          "quota",
          "Arsalan AI is busy right now. Please try again in a little while, or contact Arsalan directly.",
          diagnostic,
        );
      }
      return fail(
        502,
        "ai_unavailable",
        "Arsalan AI is temporarily unavailable. Please try again shortly, or contact Arsalan directly.",
        diagnostic,
      );
    }

    const result = await upstream.json();
    const reply = result?.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      console.error("[arsalan-ai] provider returned no usable completion.");
      return fail(502, "ai_unavailable", "Arsalan AI returned an empty reply. Please try again.");
    }

    return NextResponse.json({
      message: keepVerifiedLinks(reply.trim()),
      projectIds,
      showCta,
    });
  } catch (error) {
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      return fail(504, "timeout", "Arsalan AI took too long to respond. Please try again.");
    }
    console.error("[arsalan-ai] provider request failed:", error?.message);
    return fail(
      502,
      "ai_unavailable",
      "Arsalan AI is temporarily unavailable. Please try again shortly, or contact Arsalan directly.",
    );
  }
}
