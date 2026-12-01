"use client";

import { ArrowUpRight, Layers } from "lucide-react";
import { serviceCategories } from "@/data/siteData";
import { ServiceTabKey } from "@/components/Pillars";

interface ServicesTabsProps {
  activeTab: ServiceTabKey;
  onTabChange: (tab: ServiceTabKey) => void;
  onOpenConsultation: () => void;
}

export default function ServicesTabs({
  activeTab,
  onTabChange,
  onOpenConsultation,
}: ServicesTabsProps) {
  const currentCategory =
    serviceCategories.find((cat) => cat.key === activeTab) ??
    serviceCategories[0];

  return (
    <section
      id="services"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <Layers className="h-3.5 w-3.5" />
              <span>Capabilities & Transformation</span>
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              How We Help Organizations Grow
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {currentCategory.subtitle}
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1.5">
            {serviceCategories.map((category) => {
              const isActive = category.key === activeTab;
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => onTabChange(category.key)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-white hover:text-slate-900"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {currentCategory.highlights.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/60 p-6 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-lg bg-emerald-100/80 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  {item.badge}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  <span>Discuss This Service</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}