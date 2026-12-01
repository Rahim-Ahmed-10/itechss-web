"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import { navItems } from "@/data/siteData";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function MobileDrawer({
  isOpen,
  onClose,
  onOpenConsultation,
}: MobileDrawerProps) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  // Close on Escape and lock page scroll while the drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  const toggleGroup = (label: string) => {
    setExpandedGroup((prev) => (prev === label ? null : label));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div key="mobile-drawer" className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex h-20 items-center justify-between border-b border-slate-200 px-5">
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  itech<span className="text-emerald-600">ss</span>
                </span>
                <p className="text-[12px] font-medium text-slate-500">
                  People, process, product
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Nav groups */}
            <nav
              aria-label="Mobile"
              className="flex-1 space-y-2.5 overflow-y-auto px-5 py-5"
            >
              {navItems.map((item, index) => {
                const isExpanded = expandedGroup === item.label;
                const panelId = `drawer-panel-${index}`;

                return (
                  <motion.div
                    key={item.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.45,
                      ease: EASE,
                      delay: reduceMotion ? 0 : 0.15 + index * 0.05,
                    }}
                    className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                      isExpanded
                        ? "border-emerald-200 bg-white shadow-sm"
                        : "border-slate-200/80 bg-slate-50/60"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleGroup(item.label)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between px-4 py-4 text-left text-[15px] font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${
                          isExpanded
                            ? "rotate-180 text-emerald-600"
                            : "text-slate-500"
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={panelId}
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.3,
                            ease: EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1 border-t border-slate-100 px-2 py-2">
                            {item.children.map((sub) => (
                              <a
                                key={sub.title}
                                href={item.href}
                                onClick={onClose}
                                className="group block rounded-xl px-3 py-2.5 transition-colors hover:bg-emerald-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600"
                              >
                                <p className="text-sm font-semibold text-slate-900 transition-colors group-hover:text-emerald-700">
                                  {sub.title}
                                </p>
                                <p className="mt-0.5 text-[13px] leading-snug text-slate-600">
                                  {sub.desc}
                                </p>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="border-t border-slate-200 bg-slate-50/60 p-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenConsultation();
                }}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <span>Book a consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}