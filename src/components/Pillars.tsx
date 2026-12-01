"use client";

import { GraduationCap, Compass, Layers, ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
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

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Pillars({ onSelectPillar }: PillarsProps) {
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.12 } },
  };

  const item: Variants = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.6, ease: EASE },
    },
  };

  return (
    <section
      aria-label="What we do"
      className="relative border-b border-slate-200/80 bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7"
        >
          {corePillars.map((pillar) => {
            const pillarId = pillar.id as ServiceTabKey;
            const Icon = iconMap[pillarId] ?? Layers;

            return (
              <motion.article
                key={pillar.id}
                variants={item}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.1)] transition-all duration-300 focus-within:-translate-y-1 focus-within:border-emerald-300 focus-within:bg-emerald-50/40 focus-within:shadow-xl hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-50/40 hover:shadow-xl sm:p-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-emerald-600 transition-transform duration-500 ease-out group-focus-within:scale-x-100 group-hover:scale-x-100 motion-reduce:transition-none"
                />

                <Icon
                  aria-hidden="true"
                  strokeWidth={1}
                  className="pointer-events-none absolute -right-6 -bottom-6 h-44 w-44 text-emerald-600/5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:-rotate-6 motion-reduce:transition-none"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:ring-emerald-600">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                      {pillar.tag}
                    </span>
                  </div>

                  <h2 className="mt-8 text-balance text-2xl font-semibold leading-tight tracking-tight text-slate-900">
                    {pillar.title}
                  </h2>

                  <p className="mt-3 max-w-[46ch] text-pretty text-[15px] leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>

                <div className="relative mt-10">
                  <a
                    href="#services"
                    onClick={() => onSelectPillar(pillarId)}
                    aria-label={`Find out more about ${pillar.title}`}
                    className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-emerald-700 transition-colors after:absolute after:inset-0 after:content-[''] hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-8 focus-visible:ring-offset-white"
                  >
                    <span className="underline decoration-emerald-300 decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-emerald-600">
                      Find out more
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-emerald-600 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}