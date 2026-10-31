"use client";

import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { getProjectById, getRepoUrl } from "@/src/data/arsalanAI";

const PAGE_SIZE = 3;

function ProjectCard({ project, onNavigate }) {
  const repo = getRepoUrl(project);
  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
      <div className="relative flex h-20 items-center justify-center bg-gradient-to-br from-primary/15 to-secondary/15">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-3xl" aria-hidden="true">
            {project.emoji}
          </span>
        )}
        <span className="absolute right-2 top-2 rounded-full border border-white/10 bg-black/40 px-2 py-0.5 text-[10px] text-muted">
          {project.category}
        </span>
      </div>

      <div className="p-3">
        <h3 className="text-sm font-semibold text-white">{project.title}</h3>
        <p className="mt-1 line-clamp-3 text-xs text-muted">{project.desc}</p>

        <ul className="mt-2 flex flex-wrap gap-1" aria-label="Technologies">
          {(project.tech || []).slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="chat-action-link inline-flex items-center gap-1"
            >
              <ExternalLink size={11} aria-hidden="true" /> Live demo
            </a>
          )}
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="chat-action-link inline-flex items-center gap-1"
            >
              <Github size={11} aria-hidden="true" /> GitHub
            </a>
          )}
          <a href="#projects" onClick={onNavigate} className="chat-action-link">
            In portfolio
          </a>
          {project.privateRepo && (
            <span className="text-[11px] text-muted/70">Private repository</span>
          )}
          {project.localOnly && (
            <span className="text-[11px] text-green-400/80">Runs locally</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectCards({ ids, onNavigate }) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const items = ids.map(getProjectById).filter(Boolean);
  if (items.length === 0) return null;

  return (
    <div className="mt-3 w-full space-y-2.5">
      {items.slice(0, visible).map((project) => (
        <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
      ))}
      {visible < items.length && (
        <button
          type="button"
          onClick={() => setVisible((count) => count + PAGE_SIZE)}
          className="w-full rounded-xl border border-white/10 py-2 text-xs text-muted hover:border-primary/40 hover:text-white"
        >
          Show more projects ({items.length - visible} more)
        </button>
      )}
    </div>
  );
}
