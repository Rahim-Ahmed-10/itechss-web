"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Quote,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  ArrowUpRight,
  Building2,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { testimonials, trustedClients } from "@/data/siteData";

interface SocialProofProps {
  onOpenConsultation?: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_PLAY_DELAY = 6000;

export default function SocialProof({ onOpenConsultation }: SocialProofProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [logoErrors, setLogoErrors] = useState<Record<string, boolean>>({});
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const total = testimonials.length;
  const current = testimonials[activeIndex] ?? testimonials[0];
  const authorInitial = current.author.trim().charAt(0);

  const goTo = useCallback((index: number, dir = 1) => {
    setDirection(dir);
    setActiveIndex(index);
  }, []);

  const handlePrev = useCallback(() => {
    goTo(activeIndex === 0 ? total - 1 : activeIndex - 1, -1);
  }, [activeIndex, total, goTo]);

  const handleNext = useCallback(() => {
    goTo(activeIndex === total - 1 ? 0 : activeIndex + 1, 1);
  }, [activeIndex, total, goTo]);

  useEffect(() => {
    if (reduceMotion || isPaused || isHovering) return;
    const timer = setTimeout(() => handleNext(), AUTO_PLAY_DELAY);
    return () => clearTimeout(timer);
  }, [activeIndex, reduceMotion, isPaused, isHovering, handleNext]);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.06 } },
  };

  const item: Variants = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.45, ease: EASE },
    },
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section
      id="clients"
      className="relative border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50/50 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Impactful Engagements Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center"
        >
          <h2 className="mx-auto max-w-3xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-[2rem]">
            Impactful Engagements{" "}
            <span className="font-semibold text-slate-700">(Partial)</span>
          </h2>
        </motion.div>

        {/* Clickable Client Logos Strip */}
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6"
        >
          {trustedClients.map((client) => {
            const showLogo = client.logo && !logoErrors[client.name];
            return (
              <motion.li
                key={client.name}
                variants={item}
                className={
                  trustedClients.length % 2 === 1
                    ? "last:col-span-2 sm:last:col-span-1"
                    : undefined
                }
              >
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${client.name} website`}
                  className="group flex h-24 w-full flex-col items-center justify-center rounded-2xl border border-transparent px-3 py-2 text-center transition-all duration-300 hover:border-emerald-200/90 hover:bg-white hover:shadow-sm focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  {showLogo ? (
                    <img
                      src={client.logo}
                      alt={client.name}
                      onError={() =>
                        setLogoErrors((prev) => ({
                          ...prev,
                          [client.name]: true,
                        }))
                      }
                      className="max-h-12 w-auto max-w-[140px] object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                    />
                  ) : (
                    <span className="text-sm font-bold tracking-tight text-slate-800 transition-colors group-hover:text-emerald-700 sm:text-base">
                      {client.name}
                    </span>
                  )}

                  <span className="mt-1.5 inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-400 transition-colors group-hover:text-emerald-700">
                    <span>{client.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </span>
                </a>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* Testimonial Card */}
        <motion.figure
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="relative mt-14 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl"
        >
          <Quote
            aria-hidden="true"
            strokeWidth={1}
            className="pointer-events-none absolute -top-8 -right-8 h-48 w-48 text-emerald-100/60 sm:-top-12 sm:-right-12 sm:h-64 sm:w-64"
          />

          <div className="relative p-8 sm:p-12 lg:p-16">
            {/* Top controls */}
            <div className="mb-8 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-200">
                <Quote className="h-5 w-5" />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Resume testimonials" : "Pause testimonials"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {isPaused ? (
                    <Play className="h-4 w-4" />
                  ) : (
                    <Pause className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quote content */}
            <div className="relative min-h-[160px] sm:min-h-[140px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={current.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: EASE }}
                  className="max-w-4xl text-xl font-medium leading-relaxed tracking-tight text-slate-900 sm:text-2xl sm:leading-snug"
                >
                  <span className="text-emerald-600">&ldquo;</span>
                  {current.quote}
                  <span className="text-emerald-600">&rdquo;</span>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Author and navigation */}
            <div className="mt-10 flex flex-col gap-6 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex items-center gap-4"
              >
                {current.image && !imgErrors[current.id] ? (
                  <img
                    src={current.image}
                    alt={current.author}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [current.id]: true }))
                    }
                    className="h-14 w-14 rounded-full border-2 border-emerald-200 object-cover object-top shadow-md"
                  />
                ) : (
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-emerald-200 bg-gradient-to-br from-emerald-100 to-teal-100 text-lg font-bold text-emerald-800">
                    {authorInitial}
                  </span>
                )}

                <div>
                  <p className="text-base font-semibold text-slate-900">
                    {current.author}
                  </p>
                  <p className="text-sm font-medium text-emerald-700">
                    {current.role}
                  </p>
                </div>
              </motion.div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2" role="tablist">
                  {testimonials.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-8 bg-emerald-600"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Verified client
                </span>
              </div>
            </div>

            {/* Progress bar */}
            {!reduceMotion && !isPaused && !isHovering && (
              <div className="absolute right-0 bottom-0 left-0 h-1 bg-slate-100">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                  key={activeIndex}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: AUTO_PLAY_DELAY / 1000,
                    ease: "linear",
                  }}
                />
              </div>
            )}
          </div>
        </motion.figure>

        {/* CTA */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row"
        >
          <p className="text-sm text-slate-600">
            Ready to become our next success story?
          </p>
          {onOpenConsultation ? (
            <button
              type="button"
              onClick={onOpenConsultation}
              className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              <Building2 className="h-4 w-4 text-emerald-400" />
              Start a conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          ) : (
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              <Building2 className="h-4 w-4 text-emerald-400" />
              Start a conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}