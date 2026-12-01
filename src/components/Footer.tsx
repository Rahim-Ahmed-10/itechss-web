"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, Globe } from "lucide-react";

interface FooterProps {
  onOpenConsultation: () => void;
}

const footerColumns = [
  {
    title: "About Us",
    links: [
      { label: "Our Positioning", href: "#top" },
      { label: "Client Trust & Proof", href: "#impact" },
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
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-sm font-black text-white">
                iT
              </span>
              <span>
                iTechss<span className="text-emerald-400">.</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              People and Process Drive Product Innovation — empowering teams and
              organizations through upskilling, business consultancy, and
              scalable software solutions.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 border border-slate-800">
                <Globe className="h-3.5 w-3.5 text-emerald-400" />
                <span>www.itechss.net</span>
              </span>
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3.5 py-1.5 font-semibold text-white transition hover:bg-emerald-500"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Book Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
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
          <p>© {year} iTechss. All rights reserved.</p>
          <p>People • Process • Product</p>
        </div>
      </div>
    </footer>
  );
}