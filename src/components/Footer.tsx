"use client";

import { ArrowUpRight, Mail, Globe, ShieldCheck } from "lucide-react";

interface FooterProps {
  onOpenConsultation: () => void;
}

const footerColumns = [
  {
    title: "About Us",
    links: [
      { label: "Our Positioning", href: "#top" },
      { label: "People • Process • Product", href: "#services" },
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
    title: "Consultancy Services",
    links: [
      { label: "Process Documentation", href: "#services" },
      { label: "Requirements Gathering", href: "#services" },
      { label: "Software Selection", href: "#services" },
    ],
  },
  {
    title: "Technology Solutions",
    links: [
      { label: "Learning Management System", href: "#products" },
      { label: "E-Commerce Platform", href: "#products" },
      { label: "Custom ERP", href: "#products" },
    ],
  },
];

export default function Footer({ onOpenConsultation }: FooterProps) {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-sm font-black text-white shadow-xs">
                iT
              </span>
              <span>
                iTechss<span className="text-emerald-400">.</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              People and Process Drive Product Innovation — empowering teams and
              organizations through structured upskilling, business consultancy,
              and scalable enterprise software.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-slate-300">
                <Globe className="h-3.5 w-3.5 text-emerald-400" />
                <span>www.itechss.net</span>
              </span>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 font-semibold text-white transition hover:bg-emerald-500"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Book Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Enterprise Training • Advisory • Digital Solutions</span>
            </div>
          </div>

          {/* Sitemap Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-400 transition hover:text-emerald-400"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/90 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 iTechss. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#top" className="transition hover:text-slate-300">
              Privacy Policy
            </a>
            <span className="text-slate-700">•</span>
            <a href="#top" className="transition hover:text-slate-300">
              Terms of Service
            </a>
            <span className="text-slate-700">•</span>
            <span className="font-medium text-emerald-400/90">
              People • Process • Product
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}