"use client";

import { ArrowRight, Boxes, Check } from "lucide-react";
import { enterpriseProducts } from "@/data/siteData";

interface ProductsGridProps {
  onOpenConsultation: () => void;
}

export default function ProductsGrid({
  onOpenConsultation,
}: ProductsGridProps) {
  return (
    <section
      id="products"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
            <Boxes className="h-3.5 w-3.5" />
            <span>Technology Solutions</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Enterprise Software Products
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Purpose-built platforms designed to streamline operations, engage
            users, and support scalable enterprise growth.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {enterpriseProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {product.tag}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {product.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {product.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-800"
                >
                  <span>Request Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}