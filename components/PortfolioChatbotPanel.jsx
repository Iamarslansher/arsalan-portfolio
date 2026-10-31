"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, RotateCcw, Trash2, X } from "lucide-react";
import ChatMessage from "@/components/arsalan-ai/ChatMessage";
import {
  ASSISTANT_NAME,
  ASSISTANT_SUBTITLE,
  GREETING,
  SUGGESTED_QUESTIONS,
} from "@/src/data/arsalanAI";
import { portfolioData } from "@/src/data/portfolioData";
import {
  checkChatAvailability,
  sendChatMessages,
} from "@/src/services/chatService";

const MAX_INPUT = 1_000;
const HISTORY_LIMIT = 8;

const makeGreeting = () => ({
  id: "greeting",
  role: "assistant",
  content: GREETING,
  ts: Date.now(),
});
const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function TypingIndicator({ reduceMotion }) {
  return (
    <div
      role="status"
      aria-label="Arsalan AI is typing"
      className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-4 py-3"
    >
      <span className="sr-only">Arsalan AI is typing</span>
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-primary"
          animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 0.7, repeat: Infinity, delay: dot * 0.12 }}
        />
      ))}
    </div>
  );
}

export default function PortfolioChatbotPanel({ onClose }) {
  const reduceMotion = useReducedMotion();
  const { email, github, linkedin } = portfolioData.contact;

  const [messages, setMessages] = useState(() => [makeGreeting()]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // { text, retryId, fallback }
  const [available, setAvailable] = useState(null); // null = checking

  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const controller = new AbortController();
    checkChatAvailability({ signal: controller.signal }).then((ok) => {
      if (!controller.signal.aborted) setAvailable(ok);
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, loading, error, reduceMotion]);

  const send = useCallback(
    async (rawText, retryId = null) => {
      const text = rawText.trim();
      if (!text || loading) return;

      setError(null);
      setInput("");

      const userId = retryId || newId();
      // History excludes the greeting, failed messages and the message being (re)sent.
      const history = messages
        .filter((m) => m.id !== "greeting" && !m.failed && m.id !== userId)
        .slice(-HISTORY_LIMIT)
        .map(({ role, content }) => ({ role, content }));

      if (retryId) {
        setMessages((prev) =>
          prev.map((m) => (m.id === retryId ? { ...m, failed: false } : m)),
        );
      } else {
        setMessages((prev) => [
          ...prev,
          { id: userId, role: "user", content: text, ts: Date.now() },
        ]);
      }

      setLoading(true);
      try {
        const reply = await sendChatMessages([
          ...history,
          { role: "user", content: text },
        ]);
        setAvailable(true);
        setMessages((prev) => [
          ...prev,
          {
            id: newId(),
            role: "assistant",
            content: reply.message,
            projectIds: reply.projectIds,
            showCta: reply.showCta,
            ts: Date.now(),
          },
        ]);
      } catch (err) {
        if (err.code === "not_configured" || err.code === "ai_unavailable") {
          setAvailable(false);
        }
        setMessages((prev) =>
          prev.map((m) => (m.id === userId ? { ...m, failed: true } : m)),
        );
        setError({
          text:
            err.message ||
            "I couldn't connect right now. Please check your connection and try again.",
          retryId: userId,
          retryText: text,
        });
      } finally {
        setLoading(false);
      }
    },
    [loading, messages],
  );

  function clearConversation() {
    setMessages([makeGreeting()]);
    setError(null);
    setInput("");
    inputRef.current?.focus();
  }

  const status =
    available === null
      ? { dot: "bg-yellow-400", label: "Checking…" }
      : available
        ? { dot: "bg-green-400", label: "Online" }
        : { dot: "bg-gray-500", label: "Unavailable" };

  const showSuggestions = messages.length === 1 && !loading;

  return (
    <motion.section
      role="dialog"
      id="arsalan-ai-panel"
      aria-label={`${ASSISTANT_NAME} chat`}
      aria-modal="false"
      initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="arsalan-ai-panel glass flex min-h-0 w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40"
      // className="glass flex h-[min(36rem,calc(100dvh-7rem))] min-h-0 w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40"
    >
      {/* <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-bg/70 px-4 py-3"> */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-bg/70 px-4 py-3">
        <div className="min-w-0">
          <h2 className="font-display text-sm font-semibold">
            {ASSISTANT_NAME}
          </h2>
          <p className="mt-0.5 text-xs text-muted">{ASSISTANT_SUBTITLE}</p>
          <p
            className="mt-1 flex items-center gap-1.5 text-[10px] text-muted/80"
            role="status"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
              aria-hidden="true"
            />
            {status.label}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={clearConversation}
            disabled={loading}
            aria-label="Clear conversation"
            title="Clear conversation"
            className="chat-icon-button disabled:opacity-40"
          >
            <Trash2 size={16} />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="chat-icon-button"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      <div
        ref={listRef}
        className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        aria-label="Conversation"
      >
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            onNavigate={onClose}
          />
        ))}

        {showSuggestions && (
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => send(question)}
                className="rounded-full border border-white/10 px-3 py-1.5 text-left text-xs text-muted hover:border-primary/40 hover:text-white"
              >
                {question}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence>
          {loading && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
            >
              <TypingIndicator reduceMotion={reduceMotion} />
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-xs text-red-300"
          >
            <p>{error.text}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => send(error.retryText, error.retryId)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-full border border-red-300/30 px-3 py-1 hover:bg-red-400/10 disabled:opacity-50"
              >
                <RotateCcw size={12} aria-hidden="true" /> Try again
              </button>
              <a className="chat-action-link" href={`mailto:${email}`}>
                Email
              </a>
              <a
                className="chat-action-link"
                href={github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="chat-action-link"
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
        className="shrink-0 border-t border-white/10 bg-bg/70 p-3"
      >
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="portfolio-chat-input">
            Ask a question about Arsalan&apos;s portfolio
          </label>
          <input
            ref={inputRef}
            id="portfolio-chat-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            maxLength={MAX_INPUT}
            placeholder="Ask about Arsalan… (English / Roman Urdu)"
            disabled={loading}
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-60"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={loading || !input.trim()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white disabled:opacity-40"
          >
            <ArrowUp size={18} />
          </button>
        </div>
        <p className="mt-2 text-center text-[10px] text-muted/60">
          AI assistant · answers from Arsalan&apos;s portfolio data · can make
          mistakes
        </p>
      </form>
    </motion.section>
  );
}
