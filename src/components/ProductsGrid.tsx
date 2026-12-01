"use client";

import { ArrowRight, Boxes, Check } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { enterpriseProducts } from "@/data/siteData";

interface ProductsGridProps {
  onOpenConsultation: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProductsGrid({
  onOpenConsultation,
}: ProductsGridProps) {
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
      id="products"
      className="border-b border-slate-200/80 bg-linear-to-b from-slate-50 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-[13px] font-medium text-emerald-800 shadow-xs">
            <Boxes className="h-3.5 w-3.5 text-emerald-600" />
            Technology solutions
          </span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Enterprise software products
          </h2>
          <p className="mt-4 max-w-[56ch] text-pretty text-[17px] leading-relaxed text-slate-600">
            Purpose-built platforms designed to streamline operations, engage
            users, and support scalable enterprise growth.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {enterpriseProducts.map((product) => (
            <motion.article
              key={product.id}
              variants={item}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-emerald-300 hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-20px_rgba(5,150,105,0.28)] focus-within:border-emerald-300 sm:p-8"
            >
              {/* Accent bar draws in on hover or focus */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-emerald-600 transition-transform duration-500 ease-out group-focus-within:scale-x-100 group-hover:scale-x-100 motion-reduce:transition-none"
              />

              <Boxes
                aria-hidden="true"
                strokeWidth={1}
                className="pointer-events-none absolute -right-8 -bottom-8 h-48 w-48 text-emerald-600/4 transition-transform duration-500 group-hover:-rotate-6 motion-reduce:transition-none"
              />

              <div className="relative">
                <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                  {product.tag}
                </span>

                <h3 className="mt-6 text-balance text-xl font-semibold tracking-tight text-slate-900">
                  {product.title}
                </h3>

                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-slate-600">
                  {product.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[13.5px] font-medium leading-snug text-slate-700"
                    >
                      <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-8">
                {/* Stretched button: the whole card opens the demo request */}
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  aria-label={`Request a demo of ${product.title}`}
                  className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-emerald-700 transition-colors after:absolute after:inset-0 after:content-[''] hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-8 focus-visible:ring-offset-white"
                >
                  <span className="underline decoration-emerald-300 decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-emerald-600">
                    Request a demo
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-emerald-600 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}