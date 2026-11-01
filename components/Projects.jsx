"use client";

import { forwardRef, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";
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
  const source = project.screenshot || project.cover;
  const isScreenshot = Boolean(project.screenshot);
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
          alt={isScreenshot ? `${project.title} screenshot` : ""}
          width={900}
          height={560}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span
            aria-hidden="true"
            className="text-5xl transition-transform duration-300 group-hover:scale-110"
          >
            {project.emoji}
          </span>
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
      className="glass group flex flex-col overflow-hidden rounded-2xl border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]"
    >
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
          <p className="eyebrow mb-3">Portfolio</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted">
            A mix of AI agents, full-stack applications, and frontend projects.
          </p>
        </motion.div>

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
          <div className="mb-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
        )}

        {featured.length > 0 && rest.length > 0 && (
          <h3 className="mb-6 mt-12 text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted">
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
