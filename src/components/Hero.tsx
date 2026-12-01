"use client";

import {
  ArrowRight,
  CheckCircle2,
  Building2,
  GraduationCap,
  Compass,
  Layers,
} from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

interface HeroProps {
  onOpenConsultation: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const framework = [
  {
    icon: GraduationCap,
    title: "Skill-Up Programs",
    tag: "People",
    desc: "CBAP certification, service design & product management capability building.",
  },
  {
    icon: Compass,
    title: "Business Consultancy",
    tag: "Process",
    desc: "Process mapping, requirements engineering and right-fit software selection.",
  },
  {
    icon: Layers,
    title: "Technology Solutions",
    tag: "Product",
    desc: "Scalable ERP, LMS, e-commerce and custom enterprise platforms.",
  },
];

export default function Hero({ onOpenConsultation }: HeroProps) {
  const reduceMotion = useReducedMotion();

  const copy: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.09 } },
  };

  const rise: Variants = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.65, ease: EASE },
    },
  };

  const card: Variants = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.8,
        ease: EASE,
        delay: reduceMotion ? 0 : 0.35,
      },
    },
  };

  return (
    <section id="about" className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-0 h-130 w-130 rounded-full bg-emerald-100/60 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-100 w-100 rounded-full bg-teal-50 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left content */}
          <motion.div
            variants={copy}
            initial="hidden"
            animate="show"
            className="lg:col-span-6"
          >
            <motion.div
              variants={rise}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-1.5 text-[13px] font-medium text-emerald-800 shadow-xs backdrop-blur"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                <Building2 className="h-3 w-3 text-emerald-700" />
              </span>
              Trusted IT Consulting &amp; Enterprise Solutions
            </motion.div>

            <motion.h1
              variants={rise}
              className="mt-7 text-balance text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.6rem]"
            >
              People and process drive product innovation
            </motion.h1>

            <motion.p
              variants={rise}
              className="mt-6 max-w-[52ch] text-pretty text-[17px] leading-relaxed text-slate-600"
            >
              We help organizations scale with structured business analysis,
              industry-aligned skill development, and tailored ERP, LMS, and
              custom software platforms.
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-600 px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Explore solutions
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </a>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-7 py-3.5 text-[15px] font-semibold text-slate-800 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Talk to our experts
              </button>
            </motion.div>

            <motion.ul
              variants={rise}
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px] font-medium text-slate-600"
            >
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                CBAP certified experts
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                Enterprise-ready solutions
              </li>
            </motion.ul>
          </motion.div>

          {/* Right: framework card */}
          <motion.div
            variants={card}
            initial="hidden"
            animate="show"
            className="lg:col-span-6"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-br from-emerald-200/40 to-teal-100/30 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-16px_rgba(15,23,42,0.18)]">
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/80 px-6 py-5 sm:px-7">
                  <div>
                    <p className="text-[13px] font-medium text-emerald-700">
                      Transformation framework
                    </p>
                    <p className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">
                      How iTechss creates impact
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-[12px] font-semibold text-emerald-800">
                    3 pillars
                  </span>
                </div>

                <ol className="relative p-4 sm:p-5">
                  <span
                    aria-hidden="true"
                    className="absolute top-12 bottom-12 left-[2.65rem] w-px bg-linear-to-b from-emerald-200 via-emerald-300 to-emerald-200 sm:left-[2.9rem]"
                  />

                  {framework.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.title}
                        className="group relative flex gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-emerald-50/50"
                      >
                        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-4 ring-white transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-[15px] font-semibold text-slate-900">
                              {item.title}
                            </h3>
                            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                              {item.tag}
                            </span>
                          </div>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">
                            {item.desc}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="flex items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/60 px-6 py-4 text-[13px] sm:px-7">
                  <span className="text-slate-600">
                    Trusted by banking, telecom &amp; enterprise clients
                  </span>
                  <span className="hidden shrink-0 items-center gap-1.5 font-semibold text-emerald-700 sm:inline-flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Enterprise ready
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}