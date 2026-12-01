"use client";

import { useState } from "react";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import { navItems } from "@/data/siteData";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export default function MobileDrawer({
  isOpen,
  onClose,
  onOpenConsultation,
}: MobileDrawerProps) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleGroup = (label: string) => {
    setExpandedGroup((prev) => (prev === label ? null : label));
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs"
      />

      <aside className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl">
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-5">
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              itech<span className="text-emerald-600">ss</span>
            </span>
            <p className="text-[11px] font-medium text-slate-500">
              People • Process • Product
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
          {navItems.map((item) => {
            const isExpanded = expandedGroup === item.label;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200/80 bg-slate-50/50"
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(item.label)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold text-slate-800"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform ${
                      isExpanded ? "rotate-180 text-emerald-600" : ""
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200/70 bg-white px-4 py-2.5 space-y-2 rounded-b-xl">
                    {item.children.map((sub) => (
                      <a
                        key={sub.title}
                        href={item.href}
                        onClick={onClose}
                        className="block rounded-lg py-1.5 transition hover:text-emerald-700"
                      >
                        <p className="text-sm font-medium text-slate-900">
                          {sub.title}
                        </p>
                        <p className="text-xs text-slate-500">{sub.desc}</p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t border-slate-200 p-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </aside>
    </div>
  );
}