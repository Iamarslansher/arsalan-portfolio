"use client";

import { Mail, MessageCircle } from "lucide-react";
import { portfolioData } from "@/src/data/portfolioData";

export default function HiringCTA({ onNavigate }) {
  const { email, whatsapp } = portfolioData.contact;
  return (
    <div className="mt-3 w-full rounded-xl border border-primary/30 bg-primary/5 p-3">
      <p className="text-sm font-medium text-white">
        Interested in working with Arsalan?
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <a
          href="#contact"
          onClick={onNavigate}
          className="rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-1.5 text-xs font-medium text-white hover:opacity-90"
        >
          Contact Arsalan
        </a>
        <a href={`mailto:${email}`} className="chat-action-link inline-flex items-center gap-1.5">
          <Mail size={12} aria-hidden="true" /> Email
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="chat-action-link inline-flex items-center gap-1.5"
        >
          <MessageCircle size={12} aria-hidden="true" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
