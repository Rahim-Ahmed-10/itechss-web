"use client";

import type { KeyboardEvent } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { serviceCategories } from "@/data/siteData";
import { ServiceTabKey } from "@/components/Pillars";

interface ServicesTabsProps {
  activeTab: ServiceTabKey;
  onTabChange: (tab: ServiceTabKey) => void;
  onOpenConsultation: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ServicesTabs({
  activeTab,
  onTabChange,
  onOpenConsultation,
}: ServicesTabsProps) {
  const reduceMotion = useReducedMotion();

  const currentCategory =
    serviceCategories.find((cat) => cat.key === activeTab) ??
    serviceCategories[0];

  // Arrow keys, Home and End move between tabs, as in a native tablist
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = serviceCategories.length;
    let next = index;

    if (e.key === "ArrowRight") next = (index + 1) % count;
    else if (e.key === "ArrowLeft") next = (index - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else return;

    e.preventDefault();
    const nextKey = serviceCategories[next].key;
    onTabChange(nextKey);
    document.getElementById(`service-tab-${nextKey}`)?.focus();
  };

  return (
    <section
      id="services"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-[13px] font-medium text-emerald-800 shadow-xs">
              <Layers className="h-3.5 w-3.5 text-emerald-600" />
              Capabilities &amp; transformation
            </span>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              How we help organizations grow
            </h2>
            <motion.p
              key={currentCategory.key}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE }}
              className="mt-4 max-w-[56ch] text-pretty text-[17px] leading-relaxed text-slate-600"
            >
              {currentCategory.subtitle}
            </motion.p>
          </div>

          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Service categories"
            className="inline-flex flex-wrap gap-1 self-start rounded-full border border-slate-200 bg-slate-50 p-1.5 lg:self-auto"
          >
            {serviceCategories.map((category, index) => {
              const isActive = category.key === activeTab;
              return (
                <button
                  key={category.key}
                  id={`service-tab-${category.key}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${category.key}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onTabChange(category.key)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-tab-pill"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        bounce: 0.15,
                        duration: reduceMotion ? 0 : 0.5,
                      }}
                      className="absolute inset-0 rounded-full bg-emerald-600 shadow-md shadow-emerald-600/25"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel */}
        <motion.div
          key={currentCategory.key}
          id={`service-panel-${currentCategory.key}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${currentCategory.key}`}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: EASE }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {currentCategory.highlights.map((item) => (
            <article
              key={item.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/60 p-7 transition-all duration-300 hover:border-emerald-300 hover:bg-white hover:shadow-[0_24px_48px_-20px_rgba(5,150,105,0.25)] focus-within:border-emerald-300 focus-within:bg-white sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-emerald-600 transition-transform duration-500 ease-out group-focus-within:scale-x-100 group-hover:scale-x-100 motion-reduce:transition-none"
              />

              <div>
                <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {item.badge}
                </span>
                <h3 className="mt-5 text-balance text-xl font-semibold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>

              <div className="relative mt-8">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  aria-label={`Discuss ${item.title}`}
                  className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-emerald-700 transition-colors after:absolute after:inset-0 after:content-[''] hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-8 focus-visible:ring-offset-white"
                >
                  <span className="underline decoration-emerald-300 decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-emerald-600">
                    Discuss this service
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}