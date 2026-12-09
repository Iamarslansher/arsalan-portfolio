"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  LayoutDashboard,
  Layers,
  Plug,
  Rocket,
  Search,
  ShoppingCart,
  Wrench,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Building modern, responsive, and user-friendly interfaces using React.js, Next.js, Tailwind CSS, and JavaScript.",
    tags: ["React.js", "Next.js", "UI / UX"],
    accent: "from-cyan-400 to-sky-500",
    glow: "group-hover:shadow-cyan-500/10",
    iconColor: "text-cyan-300",
    iconBg: "bg-cyan-400/10",
  },
  {
    icon: Layers,
    title: "MERN Stack Development",
    desc: "Full-stack web applications with MongoDB, Express.js, React.js, and Node.js, including secure authentication and REST APIs.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    accent: "from-violet-400 to-indigo-500",
    glow: "group-hover:shadow-violet-500/10",
    iconColor: "text-violet-300",
    iconBg: "bg-violet-400/10",
  },
  {
    icon: Briefcase,
    title: "Business Websites",
    desc: "Professional business websites that strengthen your online presence and turn visitors into customers.",
    tags: ["Responsive", "Modern UI", "SEO"],
    accent: "from-amber-300 to-orange-500",
    glow: "group-hover:shadow-amber-500/10",
    iconColor: "text-amber-300",
    iconBg: "bg-amber-400/10",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    desc: "Responsive online stores with product management, shopping carts, authentication, and smooth checkout flows.",
    tags: ["Product Catalog", "Cart", "Checkout"],
    accent: "from-emerald-300 to-teal-500",
    glow: "group-hover:shadow-emerald-500/10",
    iconColor: "text-emerald-300",
    iconBg: "bg-emerald-400/10",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Dashboards",
    desc: "Clean admin panels with analytics, authentication, CRUD operations, and data visualization.",
    tags: ["Analytics", "CRUD", "Data UI"],
    accent: "from-fuchsia-400 to-pink-500",
    glow: "group-hover:shadow-fuchsia-500/10",
    iconColor: "text-fuchsia-300",
    iconBg: "bg-fuchsia-400/10",
  },
  {
    icon: Plug,
    title: "API Integration",
    desc: "Connecting REST APIs, Firebase services, and third-party tools to build dynamic, data-driven applications.",
    tags: ["REST APIs", "Firebase", "Services"],
    accent: "from-sky-300 to-blue-500",
    glow: "group-hover:shadow-sky-500/10",
    iconColor: "text-sky-300",
    iconBg: "bg-sky-400/10",
  },
];

const supporting = [
  { icon: Rocket, label: "Deployment", detail: "Vercel · Netlify · Hostinger" },
  { icon: Wrench, label: "Website Maintenance", detail: "Updates · Improvements" },
  { icon: Search, label: "Performance & SEO", detail: "Speed · Discoverability" },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-center gap-6 text-center"
        >
          <div>
            <p className="eyebrow mb-3">What I Offer</p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Services <span className="text-gradient">I Provide</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Thoughtful design and dependable development, tailored to what
              your project needs.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-xs font-bold text-primary">
              06
            </span>
            <span>
              <span className="block text-sm font-medium text-white">
                Core services
              </span>
              <span className="block text-xs text-muted">
                From interface to full stack
              </span>
            </span>
          </div>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.07,
                }}
                className={`group relative isolate overflow-hidden rounded-3xl border border-white/[0.09] bg-slate-950/60 p-6 shadow-lg shadow-black/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl ${service.glow}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r ${service.accent} transition-transform duration-500 ease-out group-hover:scale-x-100`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-20 -top-20 -z-10 h-48 w-48 rounded-full bg-gradient-to-br ${service.accent} opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-20`}
                />

                <div className="mb-8 flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] ${service.iconBg}`}
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.8}
                      className={service.iconColor}
                    />
                  </div>
                  <span className="font-mono text-xs tracking-wider text-white/35">
                    0{index + 1} / 06
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-muted">
                  {service.desc}
                </p>

                <div className="mt-6 flex min-h-7 flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.035] px-2.5 py-1 text-[11px] text-white/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/35">
                    Service area
                  </span>
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className={`-translate-x-1 translate-y-1 text-white/40 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 ${service.iconColor}`}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: reduceMotion ? 0 : 0.15 }}
          className="mt-8 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">
                More ways I can help
              </p>
              <p className="mt-1 text-xs text-muted">
                Supporting capabilities for a polished launch and beyond.
              </p>
            </div>
            <span className="hidden rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-wider text-primary sm:inline-flex">
              Additional support
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {supporting.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-black/10 p-4 transition-colors hover:border-primary/25 hover:bg-white/[0.035]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-white">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-muted">
                      {item.detail}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
