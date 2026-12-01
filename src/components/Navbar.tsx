"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Search, ArrowUpRight, Menu } from "lucide-react";
import { navItems } from "@/data/siteData";

interface NavbarProps {
  onOpenConsultation: () => void;
  onToggleMobileMenu?: () => void;
}

export default function Navbar({
  onOpenConsultation,
  onToggleMobileMenu,
}: NavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
              aria-hidden="true"
            >
              <path d="M3 12L21 3L14 21L11 13L3 12Z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 leading-none">
              itech<span className="text-emerald-600">ss</span>
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-wider text-slate-500 uppercase">
              People • Process • Product
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Skeleton */}
        <nav className="hidden lg:flex items-center gap-1">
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
                  className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-emerald-700"
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-600" : ""
                    }`}
                  />
                </a>

                {isOpen && (
                  <div className="absolute left-0 top-full w-80 pt-2">
                    <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xl shadow-slate-900/5">
                      <div className="mb-1.5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                        {item.label} Overview
                      </div>
                      <div className="space-y-1">
                        {item.children.map((sub) => (
                          <a
                            key={sub.title}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="group/item flex items-start justify-between rounded-xl p-2.5 transition-colors hover:bg-emerald-50/70"
                          >
                            <div>
                              <p className="text-sm font-semibold text-slate-900 group-hover/item:text-emerald-700">
                                {sub.title}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                                {sub.desc}
                              </p>
                            </div>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-emerald-600" />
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
        <div className="hidden lg:flex items-center gap-3">
          {searchOpen ? (
            <div className="flex items-center rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search services..."
                autoFocus
                onBlur={() => setSearchOpen(false)}
                className="w-40 bg-transparent pl-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-emerald-700"
            >
              <Search className="h-5 w-5" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenConsultation}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 active:scale-[0.98]"
          >
            Book a Consultation
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden hover:bg-slate-50"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}