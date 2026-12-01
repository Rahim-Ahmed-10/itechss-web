"use client";

import { ArrowRight, CheckCircle2, Building2 } from "lucide-react";

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white"
    >
      {/* Soft Premium Enterprise Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft colored glows */}
        <div className="absolute top-0 right-0 h-[520px] w-[520px] rounded-full bg-emerald-50 blur-[110px]" />
        <div className="absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-teal-50/60 blur-[100px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[300px] w-[700px] rounded-full bg-emerald-50/40 blur-[90px]" />

        {/* Subtle Grid Pattern (Enterprise feel) */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #0f172a 1px, transparent 1px),
              linear-gradient(to bottom, #0f172a 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Soft diagonal accent circles */}
        <div className="absolute -right-20 top-20 h-[500px] w-[500px] rotate-12 rounded-full border border-emerald-100/40" />
        <div className="absolute -left-32 bottom-10 h-[400px] w-[400px] -rotate-12 rounded-full border border-teal-100/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="lg:col-span-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-[13px] font-medium text-emerald-800">
              <Building2 className="h-3.5 w-3.5 text-emerald-600" />
              Trusted IT Consulting & Enterprise Solutions
            </div>

            {/* Heading */}
            <h1 className="mt-7 text-[2.6rem] font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.15]">
              People and Process Drive{" "}
              <span className="text-emerald-600">Product Innovation</span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-slate-600">
              We help organizations scale with structured business analysis,
              industry-aligned skill development, and tailored ERP, LMS, and
              custom software platforms.
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-emerald-600 px-7 py-4 text-[15px] font-semibold text-white shadow-lg shadow-emerald-200/60 transition-all duration-300 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-300/50 hover:-translate-y-0.5"
              >
                Explore Solutions
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-7 py-4 text-[15px] font-semibold text-slate-800 transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:-translate-y-0.5"
              >
                Talk to Our Experts
              </button>
            </div>

            {/* Trust Points */}
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                CBAP Certified Experts
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                Enterprise Ready Solutions
              </span>
            </div>
          </div>

          {/* Right Premium Card */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Soft glow behind card */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-200/40 to-teal-100/30 blur-2xl" />

              <div className="relative overflow-hidden rounded-[1.8rem] border border-slate-200/80 bg-white shadow-2xl shadow-slate-200/60">
                {/* Card Header */}
                <div className="border-b border-slate-100 bg-slate-50/80 px-7 py-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-wider text-emerald-600">
                        Transformation Framework
                      </p>
                      <p className="mt-1 text-lg font-bold text-slate-900">
                        How iTechss Creates Impact
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-[12px] font-semibold text-emerald-700">
                      3 Pillars
                    </span>
                  </div>
                </div>

                {/* Pillars */}
                <div className="space-y-1 p-5">
                  {[
                    {
                      number: "01",
                      title: "Skill-Up Programs",
                      tag: "People",
                      desc: "CBAP certification, service design & product management capability building.",
                    },
                    {
                      number: "02",
                      title: "Business Consultancy",
                      tag: "Process",
                      desc: "Process mapping, requirements engineering and right-fit software selection.",
                    },
                    {
                      number: "03",
                      title: "Technology Solutions",
                      tag: "Product",
                      desc: "Scalable ERP, LMS, e-commerce and custom enterprise platforms.",
                    },
                  ].map((item) => (
                    <div
                      key={item.number}
                      className="group flex gap-4 rounded-2xl p-4 transition-all duration-300 hover:bg-slate-50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-700 group-hover:bg-emerald-100 transition-colors">
                        {item.number}
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-[15px] font-semibold text-slate-900">
                            {item.title}
                          </h3>
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                            {item.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-100 bg-slate-50/60 px-7 py-4">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-slate-500">
                      Trusted by banking, telecom & enterprise clients
                    </span>
                    <span className="font-semibold text-emerald-700">
                      Enterprise Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}