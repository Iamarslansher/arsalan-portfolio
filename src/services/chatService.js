export async function checkChatAvailability({ signal } = {}) {
  try {
    const response = await fetch("/api/chat", { method: "GET", signal });
    const data = await response.json().catch(() => ({}));
    return response.ok && data.available === true;
  } catch {
    return false;
  }
}

export async function sendChatMessages(messages, { signal } = {}) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "The assistant could not respond.");
    error.code = data.code;
    error.fallback = data.fallback === true;
    throw error;
  }

  if (typeof data.message !== "string" || !data.message.trim()) {
    throw new Error("The assistant returned an empty response.");
  }
  return {
    message: data.message,
    projectIds: Array.isArray(data.projectIds) ? data.projectIds : [],
    showCta: data.showCta === true,
  };
}
