"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  PhoneCall,
  ArrowRight,
  Star,
} from "lucide-react";
import { properties } from "@/data/gennievestData";

export default function PropertiesSection({ searchFilter }) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProperties = properties.filter((item) => {
    const matchesTab =
      selectedCategory === "all" || item.category === selectedCategory;

    const matchesSearch =
      !searchFilter?.query ||
      item.title.toLowerCase().includes(searchFilter.query.toLowerCase()) ||
      item.location.toLowerCase().includes(searchFilter.query.toLowerCase()) ||
      item.type.toLowerCase().includes(searchFilter.query.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <section id="properties" className="bg-ivory pt-4 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading + Category Filter Pills */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-champagne-dark uppercase">
              Verified Listings — Fast Allocation
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-emerald-dark sm:text-4xl">
              Featured Properties
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {["all", "buy", "rent", "invest"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold capitalize transition ${
                  selectedCategory === cat
                    ? "bg-emerald-brand text-white shadow-emerald-tint"
                    : "border border-champagne/40 bg-surface text-ink hover:border-emerald-brand"
                }`}
              >
                {cat === "all" ? "All Listings" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-champagne/35 bg-surface p-10 text-center shadow-emerald-tint">
            <p className="text-base font-bold text-emerald-dark">
              No properties matched your search.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="mt-3 text-sm font-bold text-emerald-brand underline"
            >
              Show all available properties
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property, index) => (
              <motion.article
                key={property.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="min-w-0 overflow-hidden rounded-2xl border border-champagne/35 bg-surface shadow-emerald-tint"
              >
                <div className="relative h-60 w-full">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover"
                  />
                  {/* Rule #9 & #14: High-contrast highlight + urgency */}
                  <span className="absolute top-4 left-4 rounded-full bg-champagne px-3.5 py-1 text-xs font-extrabold tracking-wide text-emerald-950 uppercase shadow-gold-tint">
                    {property.category === "invest"
                      ? "3 Plots Left"
                      : `For ${property.category}`}
                  </span>
                  {/* Rule #7: Slashed zeros in price tag */}
                  <span className="numeric-slashed absolute right-4 bottom-4 rounded-lg bg-emerald-950/95 px-3 py-1.5 font-mono text-sm font-bold text-champagne backdrop-blur-xs">
                    {property.price}
                  </span>
                </div>

                <div className="p-6">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-brand">
                    <MapPin size={15} className="shrink-0 text-champagne-dark" />
                    <span className="truncate">{property.location}</span>
                  </p>
                  <h3 className="mt-1.5 text-lg font-extrabold text-emerald-dark">
                    {property.title}
                  </h3>

                  {/* Specs with Slashed Zeros */}
                  <div className="numeric-slashed mt-4 flex items-center justify-between border-t border-ivory-dark pt-4 font-mono text-xs font-bold text-ink-muted">
                    {property.beds > 0 && (
                      <span className="flex items-center gap-1.5">
                        <BedDouble size={16} className="text-emerald-brand" />
                        {property.beds} Beds
                      </span>
                    )}
                    {property.baths > 0 && (
                      <span className="flex items-center gap-1.5">
                        <Bath size={16} className="text-emerald-brand" />
                        {property.baths} Baths
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Maximize size={16} className="text-emerald-brand" />
                      {property.sqm} sqm
                    </span>
                  </div>

                  {/* Rule #5: Button strictly on one line */}
                  <Link
                    href="#contact"
                    className="mt-5 flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-ivory py-3 text-sm font-bold text-emerald-dark transition hover:bg-emerald-brand hover:text-white"
                  >
                    Book Inspection Today
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Rule #17: Client Testimonial with Hanging Quote Marks */}
        <motion.div
          id="testimonials"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-20 rounded-3xl border border-champagne/40 bg-surface p-8 shadow-emerald-tint sm:p-12"
        >
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-1 text-champagne">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#C6A15B" />
              ))}
            </div>
            {/* Rule #17: Hanging opening quotation mark outside text column */}
            <blockquote className="mt-5 -indent-[0.45em] text-xl leading-relaxed font-bold text-emerald-dark sm:text-2xl">
              &ldquo;Gennievest handled our entire land verification and
              allocation in Enugu without a single hidden fee. Within ten days,
              our survey plan and deed of assignment were ready.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm font-bold text-ink-muted">
              Engr. Chinedu Okafor —{" "}
              <span className="text-emerald-brand">Verified Homeowner</span>
            </p>
          </div>
        </motion.div>

        {/* Bottom CTA Banner */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-emerald-eased relative mt-14 overflow-hidden rounded-3xl shadow-emerald-tint"
        >
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="relative z-10 p-8 sm:p-12 lg:col-span-7">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-champagne text-champagne">
                  <PhoneCall size={24} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-2xl leading-tight font-extrabold text-white sm:text-3xl">
                    Claim Your{" "}
                    <span className="text-champagne">Private Site Tour</span>{" "}
                    Before Plots Sell Out
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed font-medium text-ivory/90">
                    Speak directly with a Gennievest advisor today and lock in
                    current estate pricing.
                  </p>
                  <Link
                    href="https://wa.me/2348000000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-champagne px-7 py-3.5 text-sm font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
                  >
                    Chat With Advisor Now
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative h-64 w-full lg:col-span-5 lg:h-full lg:min-h-[290px]">
              <div className="hidden lg:block absolute inset-y-0 -left-6 z-10 w-12 rounded-l-full border-l-8 border-champagne bg-transparent" />
              <img
                src="/images/hero-house.jpg"
                alt="Luxury home exterior"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}