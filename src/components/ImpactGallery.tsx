"use client";

import Image from "next/image";
import { Camera, CalendarCheck2, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { impactMoments } from "@/data/siteData";

interface ImpactGalleryProps {
  onOpenConsultation: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ImpactGallery({
  onOpenConsultation,
}: ImpactGalleryProps) {
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.12 } },
  };

  const item: Variants = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.6, ease: EASE },
    },
  };

  return (
    <section
      id="impact"
      className="border-b border-slate-200/80 bg-linear-to-b from-slate-50 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-[13px] font-medium text-emerald-800 shadow-xs">
              <Camera className="h-3.5 w-3.5 text-emerald-600" />
              Impact moments
            </span>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Workshops, advisory &amp; delivery highlights
            </h2>
            <p className="mt-4 max-w-[56ch] text-pretty text-[17px] leading-relaxed text-slate-600">
              Snapshots from training cohorts, business process sessions, and
              enterprise technology initiatives.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenConsultation}
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span>Host a team session</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
          </button>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {impactMoments.map((moment) => (
            <motion.article
              key={moment.id}
              variants={item}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-emerald-300 hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-20px_rgba(5,150,105,0.28)]"
            >
              <div className="relative flex h-56 flex-col justify-between overflow-hidden bg-slate-900 p-5 text-white">
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/30 to-slate-950/20"
                />

                <div className="relative z-10">
                  <span className="inline-flex rounded-full border border-emerald-300/30 bg-emerald-500/25 px-3 py-1 text-xs font-semibold text-emerald-100 backdrop-blur-sm">
                    {moment.category}
                  </span>
                </div>

                <div className="relative z-10 flex items-center gap-2 text-[13px] font-medium text-slate-100">
                  <CalendarCheck2 className="h-4 w-4 text-emerald-400" />
                  <span>{moment.meta}</span>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-balance text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-emerald-700">
                  {moment.title}
                </h3>
                <p className="mt-2.5 text-pretty text-[15px] leading-relaxed text-slate-600">
                  {moment.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}