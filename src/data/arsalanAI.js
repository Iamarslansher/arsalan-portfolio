// Shared helpers for the Arsalan AI assistant (safe for client + server).
// Source of truth for all facts: src/data/portfolioData.js (unchanged).
import { portfolioData } from "@/src/data/portfolioData";

export const ASSISTANT_NAME = "Arsalan AI";
export const ASSISTANT_SUBTITLE = "Your Personal Developer Assistant";

export const GREETING =
  "Assalam-o-Alaikum! 👋 I'm Arsalan AI, your personal assistant. I can help you explore Arsalan's projects, technical skills, services and development experience. What would you like to know?";

export const SUGGESTED_QUESTIONS = [
  "Who is Arsalan Sher?",
  "What technologies does Arsalan use?",
  "Show me his best projects.",
  "Tell me about his AI projects.",
  "Can Arsalan build an e-commerce website?",
  "What services does he offer?",
  "How can I hire Arsalan?",
  "Is Arsalan available for freelance projects?",
];

// Projects shown first for "best projects" style questions.
// Edit this list (titles must match portfolioData.js) to change what visitors see first.
export const FEATURED_TITLES = [
  "Service Booking App",
  "E-Commerce Platform",
  "Aurora Hotels & Booking",
  "Listing Loom",
  "Prompt Forge",
  "Echoes of Independence",
];

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const projects = portfolioData.projects.map((project) => ({
  ...project,
  id: slugify(project.title),
}));

export function getProjectById(id) {
  return projects.find((project) => project.id === id) || null;
}

// A project's "code" may just be the GitHub profile (no dedicated repo).
export function getRepoUrl(project) {
  if (!project.code || project.privateRepo) return null;
  const profile = portfolioData.contact.github.replace(/\/+$/, "").toLowerCase();
  return project.code.replace(/\/+$/, "").toLowerCase() === profile
    ? null
    : project.code;
}
