"use client";

import { forwardRef, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers3,
  Star,
} from "lucide-react";
import { portfolioData } from "@/src/data/portfolioData";
import { projectMeta, slugify } from "@/src/data/projectMeta";

const filters = ["All", "AI Agent", "MERN Stack", "Frontend"];
const categoryColors = {
  "AI Agent": "text-orange-400 border-orange-400/30 bg-orange-400/10",
  "MERN Stack": "text-primary border-primary/30 bg-primary/10",
  Frontend: "text-secondary border-secondary/30 bg-secondary/10",
};
const INITIAL_VISIBLE = 3;
const STEP = 3;
const MAX_TECH = 4;

const profileUrl = (portfolioData.contact?.github || "")
  .replace(/\/+$/, "")
  .toLowerCase();
const isRealLink = (url) => Boolean(url) && url !== "#";

// Merge portfolioData with presentation data (featured / screenshot / cover)
const allProjects = portfolioData.projects.map((project) => {
  const meta = projectMeta[slugify(project.title)] || {};
  return {
    ...project,
    featured: Boolean(meta.featured),
    screenshot: meta.screenshot || null,
    cover: meta.cover || null,
  };
});

function ProjectImage({ project, tall }) {
  const [failed, setFailed] = useState(false);
  const source = project.screenshot;
  const showImage = source && !failed;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-primary/15 to-secondary/15 ${
        tall ? "aspect-[16/10]" : "aspect-[16/9]"
      }`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={source}
          alt={`${project.title} project screenshot`}
          width={900}
          height={560}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-slate-950"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(6,182,212,0.2),transparent_38%),radial-gradient(circle_at_85%_85%,rgba(139,92,246,0.2),transparent_38%)]" />
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="absolute inset-x-5 bottom-4 top-4 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
              <span className="ml-auto flex items-center gap-1 text-[9px] uppercase tracking-[0.16em] text-white/35">
                <Layers3 size={10} /> Project preview
              </span>
            </div>
            <div className="flex flex-1 items-center gap-4 px-5 sm:gap-6 sm:px-8">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-primary/20 to-secondary/20 text-3xl shadow-lg shadow-primary/10 sm:h-16 sm:w-16 sm:text-4xl">
                {project.emoji}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-white sm:text-base">
                  {project.title}
                </p>
                <p className="mt-1 text-[10px] text-muted sm:text-xs">
                  {project.category}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(project.tech || []).slice(0, 3).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[9px] text-white/60"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-5 pb-3 sm:px-8">
              <span className="h-1.5 w-1/3 rounded-full bg-primary/40" />
              <span className="h-1.5 w-1/5 rounded-full bg-secondary/40" />
              <span className="h-1.5 w-1/4 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      )}
      {showImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-bg/10"
        />
      )}

      <span
        className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-sm ${categoryColors[project.category] || ""}`}
      >
        {project.category}
      </span>

      {isRealLink(project.live) ? (
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-green-400/30 bg-bg/60 px-2.5 py-1 text-[10px] font-medium text-green-400 backdrop-blur-sm">
          <span
            className="h-1.5 w-1.5 rounded-full bg-green-400"
            aria-hidden="true"
          />
          Live
        </span>
      ) : project.localOnly ? (
        <span className="absolute left-3 top-3 rounded-full border border-green-400/30 bg-bg/60 px-2.5 py-1 text-[10px] font-medium text-green-400 backdrop-blur-sm">
          Runs locally
        </span>
      ) : null}
    </div>
  );
}

const ProjectCard = forwardRef(function ProjectCard(
  { project, tall, reduceMotion },
  ref,
) {
  const hasLive = isRealLink(project.live);
  const repoIsProfile =
    !isRealLink(project.code) ||
    project.privateRepo ||
    project.code.replace(/\/+$/, "").toLowerCase() === profileUrl;
  const visibleTech = (project.tech || []).slice(0, MAX_TECH);
  const extraTech = (project.tech || []).length - visibleTech.length;

  return (
    <motion.article
      ref={ref}
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      className="glass group relative isolate flex flex-col overflow-hidden rounded-2xl border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-primary via-cyan-300 to-secondary transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
      {hasLive ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <ProjectImage project={project} tall={tall} />
        </a>
      ) : (
        <ProjectImage project={project} tall={tall} />
      )}

      <div className={`flex flex-1 flex-col ${tall ? "p-6" : "p-5"}`}>
        {project.featured && (
          <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-yellow-400">
            <Star size={12} className="fill-yellow-400" aria-hidden="true" />{" "}
            Featured
          </p>
        )}
        <h3
          className={`font-display font-semibold ${tall ? "mb-2 text-xl" : "mb-2 text-lg"}`}
        >
          {project.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">
          {project.desc}
        </p>

        <ul
          className="mb-5 flex flex-wrap gap-2"
          aria-label="Technologies used"
        >
          {visibleTech.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-muted"
            >
              {technology}
            </li>
          ))}
          {extraTech > 0 && (
            <li className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-muted/70">
              +{extraTech}
            </li>
          )}
        </ul>

        <div className="flex gap-3">
          {isRealLink(project.code) ? (
            <a
              href={repoIsProfile ? portfolioData.contact.github : project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 py-2 text-sm transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Github size={15} aria-hidden="true" />
              {repoIsProfile ? "GitHub profile" : "Code"}
            </a>
          ) : (
            <span className="flex flex-1 items-center justify-center rounded-full border border-white/10 py-2 text-sm text-muted">
              Private project
            </span>
          )}
          {hasLive ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary py-2 text-sm transition-opacity hover:opacity-90"
            >
              <ExternalLink size={15} aria-hidden="true" /> Live demo
            </a>
          ) : (
            <span className="flex flex-1 items-center justify-center rounded-full border border-white/10 bg-white/5 py-2 text-sm text-muted">
              {project.localOnly ? "Local only" : "Not published"}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
});

export default function Projects() {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(INITIAL_VISIBLE);
  const reduceMotion = useReducedMotion();

  const count = (filter) =>
    filter === "All"
      ? allProjects.length
      : allProjects.filter((project) => project.category === filter).length;

  const { featured, rest, total, shown } = useMemo(() => {
    // featured first, otherwise keep the original order
    const inView = allProjects
      .filter((project) => active === "All" || project.category === active)
      .sort((a, b) => Number(b.featured) - Number(a.featured));

    if (active === "All") {
      const featuredList = inView.filter((project) => project.featured);
      const others = inView.filter((project) => !project.featured);
      const visibleOthers = others.slice(0, visible);
      return {
        featured: featuredList,
        rest: visibleOthers,
        total: inView.length,
        shown: featuredList.length + visibleOthers.length,
      };
    }
    const visibleList = inView.slice(0, visible);
    return {
      featured: [],
      rest: visibleList,
      total: inView.length,
      shown: visibleList.length,
    };
  }, [active, visible]);

  const hasMore = total > shown;
  const expanded = visible > INITIAL_VISIBLE;

  function handleToggle() {
    if (hasMore) {
      setVisible((current) => current + STEP);
      return;
    }
    // "Show Less": collapse and bring the section back into view
    setVisible(INITIAL_VISIBLE);
    document.getElementById("projects")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="eyebrow mb-3">Selected Work</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Projects with <span className="text-gradient">Purpose</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted">
            A selection of applications and tools built across frontend,
            full-stack, and AI-focused work. Explore the live demos and source
            code where available.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-muted">
            <span className="font-semibold text-white">{allProjects.length}</span>
            Projects
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-semibold text-white">
              {allProjects.filter((project) => isRealLink(project.live)).length}
            </span>
            Live demos
          </div>
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs text-primary transition-colors hover:border-primary/50 hover:bg-primary/10"
          >
            <Github size={14} aria-hidden="true" />
            GitHub profile
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={active === filter}
              onClick={() => {
                setActive(filter);
                setVisible(INITIAL_VISIBLE);
              }}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                active === filter
                  ? "border-transparent bg-gradient-to-r from-primary to-secondary text-white shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                  : "border-white/15 text-muted hover:border-primary/50 hover:text-white"
              }`}
            >
              {filter}
              <span className="ml-2 text-xs opacity-60">{count(filter)}</span>
            </button>
          ))}
        </div>

        {featured.length > 0 && (
          <div className="mb-10">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {featured.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    tall
                    reduceMotion={reduceMotion}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {featured.length > 0 && rest.length > 0 && (
          <h3 className="mb-6 mt-12 text-center font-display text-lg font-bold uppercase tracking-[0.2em] text-gradient drop-shadow-[0_0_16px_rgba(6,182,212,0.35)]">
            More projects
          </h3>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {rest.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                reduceMotion={reduceMotion}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-sm text-muted" aria-live="polite">
            Showing {shown} of {total} projects
          </p>
          {(hasMore || expanded) && (
            <button
              type="button"
              onClick={handleToggle}
              className="rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)]"
            >
              {hasMore ? "See More Projects" : "Show Less"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
