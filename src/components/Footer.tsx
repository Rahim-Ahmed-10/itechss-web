"use client";

import {
  ArrowUp,
  ArrowUpRight,
  Globe,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

interface FooterProps {
  onOpenConsultation: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const footerColumns = [
  {
    title: "About us",
    links: [
      { label: "Our Positioning", href: "#top" },
      { label: "People, Process, Product", href: "#services" },
      { label: "Impact Highlights", href: "#impact" },
    ],
  },
  {
    title: "Skill-Up",
    links: [
      { label: "CBAP Certification Prep", href: "#services" },
      { label: "Service Design Workshop", href: "#services" },
      { label: "Digital Product Management", href: "#services" },
    ],
  },
  {
    title: "Consultancy services",
    links: [
      { label: "Process Documentation", href: "#services" },
      { label: "Requirements Gathering", href: "#services" },
      { label: "Software Selection", href: "#services" },
    ],
  },
  {
    title: "Technology solutions",
    links: [
      { label: "Learning Management System", href: "#products" },
      { label: "E-Commerce Platform", href: "#products" },
      { label: "Custom ERP", href: "#products" },
    ],
  },
];

export default function Footer({ onOpenConsultation }: FooterProps) {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden border-t border-slate-200/90 bg-slate-100 text-slate-700">
      {/* Soft emerald and slate ambient wash matching the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 right-1/4 h-80 w-80 rounded-full bg-emerald-200/40 blur-[110px]" />
        <div className="absolute bottom-0 left-1/5 h-72 w-72 rounded-full bg-slate-200/80 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 0%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 0%, black 15%, transparent 75%)",
          }}
        />
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
        className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              aria-label="iTechss, back to top"
              className="inline-flex items-center gap-3 rounded-xl text-xl font-extrabold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-100"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-sm font-black text-white shadow-md shadow-emerald-600/20 ring-1 ring-emerald-700/10">
                iT
              </span>
              <span>
                iTechss<span className="text-emerald-600">.</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-pretty text-[15px] leading-relaxed text-slate-600">
              People and process drive product innovation. We empower teams and
              organizations through structured upskilling, business
              consultancy, and scalable enterprise software.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <Mail className="h-4 w-4" />
                <span>Book a consultation</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-2xs">
                <Globe className="h-4 w-4 text-emerald-600" />
                www.itechss.net
              </span>
            </div>

            <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-600">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              Enterprise training, advisory and digital solutions
            </p>
          </div>

          {/* Sitemap columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-8"
          >
            {footerColumns.map((col, index) => {
              const headingId = `footer-col-${index}`;
              return (
                <div key={col.title}>
                  <h3
                    id={headingId}
                    className="border-b border-slate-200 pb-3 text-sm font-semibold text-slate-900"
                  >
                    {col.title}
                  </h3>
                  <ul aria-labelledby={headingId} className="mt-4 space-y-3">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="group inline-flex items-center gap-1.5 rounded text-[14px] text-slate-600 transition-colors duration-200 hover:text-emerald-700 focus-visible:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-100"
                        >
                          <span className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-200 group-hover:decoration-emerald-600/60">
                            {link.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-slate-200 pt-7 text-[13px] text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 iTechss. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#top"
              className="rounded transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-100"
            >
              Privacy Policy
            </a>
            <a
              href="#top"
              className="rounded transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-100"
            >
              Terms of Service
            </a>
            <span className="font-semibold text-emerald-700">
              People, process, product
            </span>

            <a
              href="#top"
              aria-label="Back to top"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}