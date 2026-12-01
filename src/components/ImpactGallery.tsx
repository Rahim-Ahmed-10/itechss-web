"use client";

import Image from "next/image";
import { Camera, CalendarCheck2, ArrowUpRight } from "lucide-react";
import { impactMoments } from "@/data/siteData";

interface ImpactGalleryProps {
  onOpenConsultation: () => void;
}

export default function ImpactGallery({
  onOpenConsultation,
}: ImpactGalleryProps) {
  return (
    <section
      id="impact"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <Camera className="h-3.5 w-3.5" />
              <span>Impact Moments</span>
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Workshops, Advisory & Delivery Highlights
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Snapshots from training cohorts, business process sessions, and
              enterprise technology initiatives.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:text-emerald-700"
          >
            <span>Host a Team Session</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {impactMoments.map((moment, idx) => (
            <article
              key={moment.id}
              className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
            >
              <div className="relative flex h-52 flex-col justify-between overflow-hidden bg-slate-900 p-5 text-white">
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/30" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-lg bg-emerald-500/25 px-2.5 py-1 text-xs font-semibold text-emerald-200 backdrop-blur-xs border border-emerald-400/30">
                    {moment.category}
                  </span>
                  <span className="rounded-md bg-slate-950/60 px-2 py-0.5 text-xs font-mono text-slate-200">
                    0{idx + 1}
                  </span>
                </div>

                <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-slate-100">
                  <CalendarCheck2 className="h-4 w-4 text-emerald-400" />
                  <span>{moment.meta}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {moment.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {moment.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}