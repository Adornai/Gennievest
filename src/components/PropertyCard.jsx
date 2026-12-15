"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Tilt3DCard from "./Tilt3DCard";
import {
  MapPin,
  FileCheck2,
  Maximize,
  CreditCard,
  ArrowRight,
  CalendarCheck,
} from "lucide-react";

export default function PropertyCard({ property, index = 0 }) {
  const isAvailable = property.availability.toLowerCase() === "available";

  return (
    <Tilt3DCard maxTilt={6}>
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        className="group flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-champagne/35 bg-surface shadow-emerald-tint"
      >
        <div>
          {/* Image & Status Overlays */}
          <div className="relative h-60 w-full overflow-hidden">
            <img
              src={property.image}
              alt={`${property.title} in ${property.location}`}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <span
              className={`absolute top-4 left-4 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wide uppercase ${
                isAvailable
                  ? "bg-champagne text-emerald-950 shadow-gold-tint"
                  : "bg-emerald-950 text-ivory"
              }`}
            >
              {property.availability}
            </span>
            <span className="numeric-slashed absolute right-4 bottom-4 rounded-lg bg-emerald-950/95 px-3.5 py-1.5 font-mono text-sm font-bold text-champagne backdrop-blur-xs">
              {property.price}
            </span>
          </div>

          {/* Verified Details */}
          <div className="p-6">
            <div className="flex items-center justify-between gap-2 text-sm font-semibold text-emerald-brand">
              <span className="flex min-w-0 items-center gap-1.5">
                <MapPin size={15} className="shrink-0 text-champagne-dark" />
                <span className="truncate">{property.location}</span>
              </span>
              <span className="shrink-0 rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-dark">
                {property.category}
              </span>
            </div>

            <h3 className="mt-2 text-xl font-extrabold text-emerald-dark">
              {property.title}
            </h3>

            <dl className="mt-4 space-y-2.5 border-t border-ivory-dark pt-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-1.5 font-semibold text-ink-muted">
                  <Maximize size={15} className="shrink-0 text-emerald-brand" />
                  Size / Area
                </dt>
                <dd className="numeric-slashed font-mono font-bold text-emerald-dark">
                  {property.plotSize}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-2">
                <dt className="flex shrink-0 items-center gap-1.5 font-semibold text-ink-muted">
                  <FileCheck2 size={15} className="shrink-0 text-emerald-brand" />
                  Title Status
                </dt>
                <dd className="text-right font-bold text-emerald-dark">
                  {property.titleDocument}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-2">
                <dt className="flex shrink-0 items-center gap-1.5 font-semibold text-ink-muted">
                  <CreditCard size={15} className="shrink-0 text-emerald-brand" />
                  Payment Plan
                </dt>
                <dd className="text-right font-semibold text-ink">
                  {property.paymentOptions}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Dual Single-Line Action Buttons */}
        <div className="grid grid-cols-2 gap-3 border-t border-ivory-dark bg-ivory/40 p-5">
          <Link
            href={`/properties/${property.slug}`}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-brand bg-surface px-3 py-2.5 text-sm font-bold text-emerald-brand transition hover:bg-emerald-brand hover:text-white"
          >
            View Details
            <ArrowRight size={15} />
          </Link>
          <Link
            href={`/contact?property=${encodeURIComponent(property.title)}`}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-brand px-3 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-950"
          >
            <CalendarCheck size={15} />
            Inspect
          </Link>
        </div>
      </motion.article>
    </Tilt3DCard>
  );
}