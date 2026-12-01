"use client";

import { Quote, Building2 } from "lucide-react";
import { featuredTestimonial, trustedClients } from "@/data/siteData";

export default function SocialProof() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Trusted Clients Strip */}
        <div className="text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <Building2 className="h-3.5 w-3.5" />
            <span>Trusted By Industry Leaders</span>
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Organizations We Have Worked With
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {trustedClients.map((client) => (
            <div
              key={client}
              className="flex h-20 items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 text-center transition hover:border-emerald-300 hover:bg-emerald-50/40"
            >
              <span className="text-sm font-bold tracking-wide text-slate-800 sm:text-base">
                {client}
              </span>
            </div>
          ))}
        </div>

        {/* Testimonial Spotlight */}
        <div className="mt-14 rounded-3xl border border-slate-200/90 bg-slate-900 p-7 text-white shadow-lg sm:p-10 lg:p-12">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
            <Quote className="h-5 w-5" />
          </div>

          <blockquote className="mt-6 max-w-4xl text-lg font-medium leading-relaxed text-slate-100 sm:text-2xl sm:leading-snug">
            “{featuredTestimonial.quote}”
          </blockquote>

          <div className="mt-7 flex flex-col border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-base font-bold text-white">
                {featuredTestimonial.author}
              </p>
              <p className="text-sm text-emerald-300">
                {featuredTestimonial.role}
              </p>
            </div>
            <span className="mt-3 inline-block w-fit rounded-full bg-slate-800 px-3.5 py-1 text-xs font-medium text-slate-300 sm:mt-0">
              Verified Client Perspective
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}