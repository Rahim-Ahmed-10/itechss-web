"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Search,
  ArrowUpRight,
  Menu,
  X,
  CornerDownRight,
} from "lucide-react";
import { navItems } from "@/data/siteData";

interface NavbarProps {
  onOpenConsultation: () => void;
  onToggleMobileMenu?: () => void;
  logoSrc?: string;
}

const DEFAULT_LOGO_URL =
  "https://itechss.net/wp-content/uploads/2025/01/headerlogo-removebg-preview.png";

export default function Navbar({
  onOpenConsultation,
  onToggleMobileMenu,
  logoSrc = DEFAULT_LOGO_URL,
}: NavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [logoError, setLogoError] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const matches: {
      title: string;
      desc: string;
      category: string;
      href: string;
    }[] = [];

    for (const item of navItems) {
      for (const child of item.children) {
        if (
          child.title.toLowerCase().includes(q) ||
          child.desc.toLowerCase().includes(q) ||
          item.label.toLowerCase().includes(q)
        ) {
          matches.push({
            title: child.title,
            desc: child.desc,
            category: item.label,
            href: item.href,
          });
        }
      }
    }

    return matches.slice(0, 6);
  }, [searchQuery]);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  const hasValidLogo = Boolean(logoSrc && !logoError);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 w-full border-b border-slate-200/85 bg-white/90 shadow-[0_1px_12px_-4px_rgba(15,23,42,0.08)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
        >
          {hasValidLogo ? (
            <img
              src={logoSrc}
              alt="iTechss logo"
              onError={() => setLogoError(true)}
              className="h-11 w-auto max-w-[175px] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20 ring-1 ring-emerald-700/10 transition-transform duration-300 group-hover:scale-105">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M3 12L21 3L14 21L11 13L3 12Z" />
                </svg>
              </span>

              <div className="flex flex-col">
                <span className="text-[22px] font-extrabold leading-none tracking-tight text-slate-900">
                  itech<span className="text-emerald-600">ss</span>
                  <span className="text-emerald-600">.</span>
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  People • Process • Product
                </span>
              </div>
            </>
          )}
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isOpen = activeDropdown === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  onFocus={() => setActiveDropdown(item.label)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isOpen
                      ? "bg-emerald-50/80 text-emerald-700"
                      : "text-slate-700 hover:bg-slate-100/80 hover:text-emerald-700"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-emerald-600"
                        : "text-slate-400"
                    }`}
                  />
                </a>

                {isOpen && (
                  <div className="absolute top-full left-0 z-50 w-84 pt-2.5">
                    <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5">
                      <div className="mb-1.5 flex items-center justify-between px-3 py-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                          {item.label}
                        </span>
                        <a
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-500 transition hover:text-emerald-700"
                        >
                          <span>View all</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>

                      <div className="space-y-1">
                        {item.children.map((sub) => (
                          <a
                            key={sub.title}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="group/item flex items-start justify-between gap-2 rounded-xl p-2.5 transition-colors hover:bg-emerald-50/75"
                          >
                            <div>
                              <p className="text-sm font-semibold text-slate-900 group-hover/item:text-emerald-700">
                                {sub.title}
                              </p>
                              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                                {sub.desc}
                              </p>
                            </div>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-emerald-600" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <div className="relative">
            {searchOpen ? (
              <div className="flex items-center rounded-xl border border-emerald-300 bg-slate-50/90 px-3 py-1.5 shadow-2xs ring-2 ring-emerald-500/15">
                <Search className="h-4 w-4 shrink-0 text-emerald-600" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search solutions..."
                  autoFocus
                  aria-label="Search solutions and services"
                  className="w-44 bg-transparent px-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="rounded-md p-0.5 text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/60 text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Search className="h-4.5 w-4.5" />
              </button>
            )}

            {/* Quick Search Results Popover */}
            {searchOpen && searchQuery.trim().length > 0 && (
              <div className="absolute top-full right-0 z-50 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                {searchResults.length > 0 ? (
                  <div className="space-y-1">
                    {searchResults.map((res) => (
                      <a
                        key={`${res.category}-${res.title}`}
                        href={res.href}
                        onClick={closeSearch}
                        className="flex items-start gap-2.5 rounded-xl p-2.5 text-left transition hover:bg-emerald-50/75"
                      >
                        <CornerDownRight className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {res.title}
                          </p>
                          <p className="text-[11px] font-medium text-emerald-700">
                            {res.category}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="px-3 py-4 text-center text-xs text-slate-500">
                    No matching service or solution found.
                  </p>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenConsultation}
            className="group inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <span>Book a Consultation</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}