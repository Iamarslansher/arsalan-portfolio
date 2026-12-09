"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Eye,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  doc,
  getDoc,
  increment,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { portfolioData } from "@/src/data/portfolioData";

const openToOptions = ["Internship", "Freelance", "Collaborations"];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
];

const services = [
  "Frontend Development",
  "MERN Stack Development",
  "Business Websites",
  "E-Commerce Development",
  "Admin Dashboards",
  "API Integration",
];

const socials = [
  { icon: Github, href: portfolioData.contact.github, label: "GitHub" },
  { icon: Linkedin, href: portfolioData.contact.linkedin, label: "LinkedIn" },
  { icon: Instagram, href: portfolioData.contact.instagram, label: "Instagram" },
  { icon: Facebook, href: portfolioData.contact.facebook, label: "Facebook" },
];

export default function Footer() {
  const [visitors, setVisitors] = useState(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetWord = openToOptions[currentWordIndex];
    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          setCurrentText(targetWord.substring(0, currentText.length + 1));
          if (currentText === targetWord) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setCurrentText(targetWord.substring(0, currentText.length - 1));
          if (currentText === "") {
            setIsDeleting(false);
            setCurrentWordIndex(
              (previous) => (previous + 1) % openToOptions.length,
            );
          }
        }
      },
      isDeleting ? 40 : 80,
    );

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  useEffect(() => {
    if (!db) {
      setVisitors(null);
      return;
    }

    const updateVisitors = async () => {
      try {
        const visitorRef = doc(db, "portfolio", "visitors");
        const alreadyVisited = localStorage.getItem("portfolio-visited");

        if (!alreadyVisited) {
          const snapshot = await getDoc(visitorRef);

          if (snapshot.exists()) {
            await updateDoc(visitorRef, { count: increment(1) });
          } else {
            await setDoc(visitorRef, { count: 1 });
          }

          localStorage.setItem("portfolio-visited", "true");
        }

        const latest = await getDoc(visitorRef);
        if (latest.exists()) setVisitors(latest.data().count);
      } catch (error) {
        console.error("Unable to load portfolio visitor count.", error);
      }
    };

    updateVisitors();
  }, []);

  const contactItems = [
    {
      icon: MapPin,
      label: portfolioData.contact.location,
      href: `https://maps.google.com/?q=${encodeURIComponent(portfolioData.contact.location)}`,
    },
    {
      icon: Mail,
      label: portfolioData.contact.email,
      href: `mailto:${portfolioData.contact.email}`,
    },
    {
      icon: Phone,
      label: portfolioData.contact.phone,
      href: `tel:${portfolioData.contact.phone.replace(/[^\d+]/g, "")}`,
    },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-bg/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.75fr_1.15fr_1fr] lg:gap-12 lg:py-16">
        <div>
          <a
            href="#home"
            className="font-display text-3xl font-bold tracking-tight"
            aria-label="Arsalan Sher, back to home"
          >
            <span className="text-white">Arsalan </span>
            <span className="text-gradient">Sher</span>
          </a>
          <p className="mt-1 text-sm font-medium text-primary">
            {portfolioData.headline}
          </p>
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
            {portfolioData.about}
          </p>

          <div className="mt-6 flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="font-display text-lg font-semibold text-white">
            Quick Links
          </h2>
          <ul className="mt-5 space-y-3.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary transition-transform group-hover:scale-125" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-semibold text-white">
            Services
          </h2>
          <ul className="mt-5 space-y-3.5">
            {services.map((service) => (
              <li key={service}>
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-white"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-secondary transition-transform group-hover:scale-125" />
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold text-white">
            Contact
          </h2>
          <ul className="mt-5 space-y-4">
            {contactItems.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("https://") ? "_blank" : undefined}
                  rel={
                    href.startsWith("https://")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-start gap-3 text-sm text-muted transition-colors hover:text-white"
                >
                  <Icon
                    size={17}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="break-words">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn-outline mt-6 inline-flex items-center gap-2 !px-4 !py-2.5 text-sm"
          >
            Get in Touch <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-xs text-muted sm:text-left">
            © {new Date().getFullYear()} {portfolioData.name}. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
            <div
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2"
              title="Contact preferences; separate from live portfolio connection status."
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap text-xs text-muted">
                Open to
                <span className="min-w-[88px] font-medium text-emerald-400">
                  {currentText}
                  <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-emerald-400 align-middle" />
                </span>
              </span>
            </div>

            <div
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2"
              aria-live="polite"
            >
              <Eye size={15} className="text-primary" aria-hidden="true" />
              <span className="whitespace-nowrap text-xs text-muted">
                {visitors === null
                  ? "Visitor count unavailable"
                  : `${visitors.toLocaleString()} Visitors`}
              </span>
            </div>

            <a
              href="#home"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white transition-transform hover:-translate-y-1"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
