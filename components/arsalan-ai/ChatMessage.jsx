"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Check, Copy } from "lucide-react";
import ProjectCards from "./ProjectCards";
import HiringCTA from "./HiringCTA";

const markdownComponents = {
  a: ({ href = "", children }) => {
    const external = /^https?:\/\//i.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="break-words text-primary underline underline-offset-2 hover:text-white"
      >
        {children}
      </a>
    );
  },
  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="mb-2 list-disc space-y-1 pl-5 last:mb-0">{children}</ul>,
  ol: ({ children }) => <ol className="mb-2 list-decimal space-y-1 pl-5 last:mb-0">{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
  h1: ({ children }) => <p className="mb-1 font-semibold text-white">{children}</p>,
  h2: ({ children }) => <p className="mb-1 font-semibold text-white">{children}</p>,
  h3: ({ children }) => <p className="mb-1 font-semibold text-white">{children}</p>,
  code: ({ children }) => (
    <code className="rounded bg-white/10 px-1 py-0.5 text-[12px]">{children}</code>
  ),
};

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard not available */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Response copied" : "Copy response"}
      className="inline-flex items-center gap-1 text-muted/70 hover:text-white"
    >
      {copied ? <Check size={11} aria-hidden="true" /> : <Copy size={11} aria-hidden="true" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function ChatMessage({ message, onNavigate }) {
  const isUser = message.role === "user";
  const time = new Date(message.ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm border border-primary/20 bg-primary/20 text-white"
            : "rounded-bl-sm border border-white/10 bg-white/5 text-gray-100"
        } ${message.failed ? "opacity-60" : ""}`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        ) : (
          <div className="break-words">
            <ReactMarkdown skipHtml disallowedElements={["img"]} components={markdownComponents}>
              {message.content}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {!isUser && message.projectIds?.length > 0 && (
        <div className="w-[90%]">
          <ProjectCards ids={message.projectIds} onNavigate={onNavigate} />
        </div>
      )}
      {!isUser && message.showCta && (
        <div className="w-[90%]">
          <HiringCTA onNavigate={onNavigate} />
        </div>
      )}

      <div className="mt-1 flex items-center gap-3 px-1 text-[10px] text-muted/70">
        <time dateTime={new Date(message.ts).toISOString()}>{time}</time>
        {!isUser && <CopyButton text={message.content} />}
      </div>
    </div>
  );
}
