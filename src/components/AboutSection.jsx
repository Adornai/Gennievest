"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Home, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";

const pillars = [
  {
    title: "Dream Homes",
    description:
      "Move into architectural residences crafted for modern family comfort, verified title security, and lasting value.",
    cta: "View Available Homes",
    href: "#properties",
    icon: Home,
    image: "/images/hero-house.jpg",
  },
  {
    title: "Smart Investments",
    description:
      "Lock in early-stage estate plots in high-growth corridors before next quarter's infrastructure price appreciation.",
    cta: "Explore High-ROI Plots",
    href: "#properties",
    icon: TrendingUp,
    image: "/images/hero-house.jpg",
  },
  {
    title: "Trusted Services",
    description:
      "From physical site verification to instant C-of-O documentation, our legal and engineering team protects every step.",
    cta: "Book Consultation",
    href: "#contact",
    icon: ShieldCheck,
    image: "/images/hero-house.jpg",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-ivory py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-extrabold text-emerald-dark sm:text-4xl">
            About Gennievest
          </h2>

          {/* Champagne Gold Divider */}
          <div className="my-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-16 bg-champagne" />
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/50 bg-surface text-emerald-brand shadow-emerald-tint">
              <Home size={16} />
            </span>
            <span className="h-[2px] w-16 bg-champagne" />
          </div>

          <p className="text-base leading-relaxed font-medium text-ink-muted">
            We are committed to delivering verified properties and transparent
            real estate investments tailored to your legacy goals.
          </p>
        </motion.div>

        {/* Rule #8: Each card + overlapping circular badge is one cohesive motion unit */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group min-w-0 overflow-hidden rounded-2xl border border-champagne/35 bg-surface shadow-emerald-tint"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative px-6 pt-9 pb-6">
                  {/* Overlapping Badge inside the same opacity group */}
                  <div className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-emerald-brand text-white shadow-emerald-tint">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-emerald-dark">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed font-medium text-ink-muted">
                    {item.description}
                  </p>

                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-emerald-brand transition hover:text-champagne-dark"
                  >
                    {item.cta}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}