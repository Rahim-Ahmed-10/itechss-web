"use client";

import { GraduationCap, Compass, Layers, ArrowRight } from "lucide-react";
import { corePillars } from "@/data/siteData";

export type ServiceTabKey = "skill-up" | "consultancy" | "technology";

interface PillarsProps {
  onSelectPillar: (tabKey: ServiceTabKey) => void;
}

const iconMap = {
  "skill-up": GraduationCap,
  consultancy: Compass,
  technology: Layers,
};

export default function Pillars({ onSelectPillar }: PillarsProps) {
  return (
    <section className="border-b border-slate-200/80 bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {corePillars.map((pillar) => {
            const pillarId = pillar.id as ServiceTabKey;
            const Icon = iconMap[pillarId] ?? Layers;

            return (
              <div
                key={pillar.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {pillar.tag}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold leading-snug text-slate-900">
                    {pillar.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href="#services"
                    onClick={() => onSelectPillar(pillarId)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-800"
                  >
                    <span>Find Out More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}