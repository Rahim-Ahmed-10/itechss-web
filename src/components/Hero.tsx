"use client";

import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>Trusted IT Consulting, Skill-Up & Enterprise Solutions</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
              People and Process Drive{" "}
              <span className="text-emerald-600">Product Innovation</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              We help organizations scale with structured business analysis,
              industry-aligned skill development, and tailored ERP, LMS, and
              custom software platforms that eliminate operational bottlenecks.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Talk to Our Experts
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-slate-100 pt-6 text-xs font-medium text-slate-600 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                CBAP & Process Frameworks
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Enterprise ERP & Digital Products
              </span>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-slate-200/90 bg-slate-900 p-6 text-white shadow-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Transformation Framework
                  </p>
                  <p className="mt-1 text-lg font-bold">
                    How iTechss Delivers Impact
                  </p>
                </div>
                <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                  3 Pillars
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      01. Skill-Up Programs
                    </span>
                    <span className="text-xs font-medium text-emerald-400">
                      People
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    CBAP certification prep, service design workshops, and
                    product management capability building.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      02. Business Consultancy
                    </span>
                    <span className="text-xs font-medium text-emerald-400">
                      Process
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Process mapping, requirements gathering, and right-fit
                    software selection for teams.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      03. Technology Solutions
                    </span>
                    <span className="text-xs font-medium text-emerald-400">
                      Product
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Scalable ERP, LMS, e-commerce, mobility, and custom
                    enterprise integrations.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-emerald-600/20 px-4 py-3 text-xs text-emerald-200 border border-emerald-500/30">
                <span>Trusted across banking, telecom & enterprise</span>
                <span className="font-bold text-white">Enterprise Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}