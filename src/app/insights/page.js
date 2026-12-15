"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { insightsArticles } from "@/data/gennievestData";

export default function InsightsPage() {
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = [
    "All",
    "Real Estate for Beginners",
    "Property Documentation",
    "Investment Strategies",
    "Wealth and Asset Ownership",
    "Market Insights",
  ];

  const visibleArticles =
    selectedCat === "All"
      ? insightsArticles
      : insightsArticles.filter((a) => a.category === selectedCat);

  return (
    <div className="min-h-svh bg-ivory">
      <Navbar />

      <section className="bg-emerald-eased py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
            Gennievest Insights
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Knowledge. Perspective. Smarter Property Decisions.
          </h1>
          <p className="mt-4 max-w-2xl text-base font-medium text-ivory/90 sm:text-lg">
            Explore practical real estate education, documentation breakdowns,
            and objective market observations across Enugu, Asaba, and Nigeria.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                selectedCat === cat
                  ? "bg-emerald-brand text-white shadow-emerald-tint"
                  : "border border-champagne/40 bg-surface text-ink hover:border-emerald-brand"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 12 Articles Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-champagne/35 bg-surface p-7 shadow-emerald-tint"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-champagne-dark uppercase">
                    <BookOpen size={14} />
                    {article.category}
                  </span>
                  <span className="numeric-slashed font-mono text-xs font-bold text-ink-muted">
                    #{String(article.id).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="mt-4 text-lg leading-snug font-extrabold text-emerald-dark">
                  {article.title}
                </h2>
              </div>

              <div className="mt-6 border-t border-ivory-dark pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-brand hover:text-champagne-dark"
                >
                  Request Full Brief &amp; Guidance
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Editorial Disclaimer */}
        <p className="mt-12 rounded-2xl border border-champagne/30 bg-surface p-6 text-xs leading-relaxed font-medium text-ink-muted">
          <strong>Editorial Note:</strong> Gennievest Insights distinguishes
          between verified statutory facts, professional opinion, and market
          observations. Anticipated appreciation or development trends should
          never be interpreted as guaranteed returns.
        </p>
      </section>

      <Footer />
    </div>
  );
}