"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileSearch,
  Handshake,
  Layers,
  ShieldCheck,
  TrendingUp,
  BookOpen,
  Star,
  PhoneCall,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { properties, services, insightsArticles } from "@/data/gennievestData";

const differentiators = [
  {
    title: "Education before persuasion",
    desc: "We help clients understand their property choices before making financial commitments.",
  },
  {
    title: "Transparency before transaction",
    desc: "We communicate relevant property information, documentation status, and purchase terms clearly.",
  },
  {
    title: "Due diligence before acquisition",
    desc: "We encourage appropriate legal and survey verification before commitments are made.",
  },
  {
    title: "Strategy before investment",
    desc: "We align every recommendation with individual goals, budgets, and holding timelines.",
  },
  {
    title: "Relationships beyond sales",
    desc: "We value clear communication, accountability, and continuing client support after allocation.",
  },
];

const philosophyChecklist = [
  "Clear investment objectives & intended use",
  "Realistic financial capacity & payment structure",
  "Strategic location & road accessibility",
  "Verified ownership & title documentation",
  "Infrastructure & development prospects",
  "Market demand & objective risk evaluation",
  "Expected holding period & exit strategy",
];

const lineOne = "Beyond Properties,";
const lineTwo = "We Build Legacies.";
const luxuryEase = [0.16, 1, 0.3, 1];

export default function HomePage() {
  return (
    <div className="min-h-svh bg-ivory">
      {/* SECTION 1: HERO SECTION */}
      <section className="relative flex min-h-[88svh] flex-col justify-between overflow-hidden bg-emerald-eased text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-house.jpg"
            alt="Modern luxury residence by Gennievest Properties"
            className="h-full w-full object-cover object-right opacity-55 lg:opacity-75"
          />
          <div className="bg-hero-scrim-eased absolute inset-0" />
        </div>

        <Navbar transparent />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-4 px-6 pt-2 pb-10 lg:grid-cols-12 lg:px-10 lg:pt-0 lg:pb-0">
          {/* Left: Two-Line Giant Headline (Begins slowly after portrait settles) */}
          <div className="min-w-0 lg:col-span-8 lg:pb-10">
            <h1
              aria-label="Beyond Properties, We Build Legacies."
              className="text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[clamp(2.65rem,4.35vw,4.35rem)]"
            >
              {/* Line 1: Starts at 0.95s with unhurried 0.058s per-letter cadence */}
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{
                  duration: 1.55,
                  delay: 0.95,
                  ease: luxuryEase,
                }}
                className="block lg:whitespace-nowrap"
              >
                {lineOne.split("").map((char, index) => (
                  <motion.span
                    key={`l1-${index}`}
                    initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.65,
                      delay: 0.95 + index * 0.058,
                      ease: luxuryEase,
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>

              {/* Line 2: Follows smoothly at 2.1s in Champagne Gold */}
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{
                  duration: 1.6,
                  delay: 2.1,
                  ease: luxuryEase,
                }}
                className="mt-2 block text-champagne lg:whitespace-nowrap"
              >
                {lineTwo.split("").map((char, index) => (
                  <motion.span
                    key={`l2-${index}`}
                    initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.65,
                      delay: 2.1 + index * 0.058,
                      ease: luxuryEase,
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {char}
                  </motion.span>
                ))}
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: [0.95, 0.3, 0.95] }}
                  transition={{
                    scaleY: { duration: 0.5, delay: 3.15 },
                    opacity: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="ml-2 inline-block h-[0.78em] w-[4px] translate-y-1 rounded-full bg-champagne shadow-[0_0_14px_rgba(214,180,108,0.85)]"
                />
              </motion.span>
            </h1>

            {/* Gold Architectural Accent Rule */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                duration: 1.0,
                delay: 3.15,
                ease: luxuryEase,
              }}
              style={{ transformOrigin: "left" }}
              className="mt-6 h-[2px] w-44 rounded-full bg-gradient-to-r from-champagne via-champagne-light to-transparent"
            />

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 3.35,
                ease: luxuryEase,
              }}
              className="mt-8 flex flex-wrap items-center gap-7"
            >
              <Link
                href="/properties"
                className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#FAF8F2] px-7 py-3.5 text-sm font-extrabold text-[#043927] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:text-base"
              >
                Explore Properties
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="group relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap py-2 text-sm font-bold text-white/90 transition-colors duration-300 hover:text-white sm:text-base"
              >
                <span>Speak With an Investment Consultant</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
                <span className="absolute right-0 bottom-0.5 left-0 h-[1.5px] origin-left scale-x-50 bg-white/45 transition-transform duration-300 group-hover:scale-x-100 group-hover:bg-white" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Slow, Graceful Portrait Rise (0.2s -> 1.45s) */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 1.25,
              delay: 0.2,
              ease: luxuryEase,
            }}
            className="relative mx-auto flex min-w-0 self-end justify-center lg:col-span-4 lg:justify-end"
          >
            <div className="relative flex h-[430px] w-[340px] items-end justify-center sm:h-[520px] sm:w-[420px] lg:h-[620px] lg:w-[490px]">
              <img
                src="/images/agent.png"
                alt="Gennievest Properties Leadership"
                className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: WELCOME TO Gennievest */}
      <section className="border-b border-champagne/25 bg-surface py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold tracking-[0.16em] text-champagne-dark uppercase">
              Welcome to Gennievest
            </p>
            <h2 className="mt-2 text-3xl leading-tight font-extrabold text-emerald-dark sm:text-4xl">
              More Than Properties. A Smarter Approach to Ownership.
            </h2>
            <p className="mt-5 text-base leading-relaxed font-medium text-ink-muted">
              At Gennievest Properties Company Limited, we see real estate as
              more than the acquisition of land and buildings. We see
              opportunities to build assets, create financial stability and
              establish a legacy that can serve generations.
            </p>
            <p className="mt-4 text-base leading-relaxed font-medium text-ink-muted">
              Our approach combines market awareness, property education, due
              diligence and professional guidance to help clients navigate real
              estate with greater clarity and confidence—whether acquiring your
              first plot or expanding an investment portfolio.
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-emerald-brand px-7 py-3.5 text-sm font-bold text-white shadow-emerald-tint transition hover:bg-emerald-950"
              >
                Discover Gennievest
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-champagne/40 bg-ivory p-8 shadow-emerald-tint lg:col-span-5 sm:p-10">
            <p className="text-xs font-extrabold tracking-[0.18em] text-emerald-brand uppercase">
              Our Core Statement
            </p>
            <p className="mt-4 text-2xl leading-snug font-extrabold text-emerald-dark">
              &ldquo;We don&apos;t just sell properties. We build informed
              property owners.&rdquo;
            </p>
            <div className="mt-6 border-t border-champagne/30 pt-5 text-sm font-semibold text-ink-muted">
              Operating across strategic Nigerian growth corridors including{" "}
              <span className="font-bold text-emerald-dark">Enugu</span> and{" "}
              <span className="font-bold text-emerald-dark">Asaba</span>.
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT WE DO (6 SERVICES WITH EDITORIAL PHOTOGRAPHY) */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.16em] text-champagne-dark uppercase">
              What We Do
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-emerald-dark sm:text-4xl">
              Real Estate Solutions Designed Around Your Goals.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const icons = [
                Compass,
                Layers,
                TrendingUp,
                ShieldCheck,
                FileSearch,
                Handshake,
              ];
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={service.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-champagne/35 bg-surface shadow-emerald-tint transition-all duration-300 hover:-translate-y-1 hover:border-champagne/70"
                >
                  <div>
                    {/* 16:9 Architectural Image Header */}
                    <div className="relative h-48 w-full overflow-hidden bg-emerald-950">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/65 via-transparent to-transparent" />

                      {/* Floating Icon Badge */}
                      <div className="absolute bottom-3.5 left-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-emerald-950/85 text-champagne shadow-lg backdrop-blur-md">
                        <Icon size={21} />
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 pt-5">
                      <h3 className="text-xl leading-snug font-extrabold text-emerald-dark">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed font-medium text-ink-muted">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer CTA */}
                  <div className="px-6 pb-6">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-emerald-brand transition-colors hover:text-champagne-dark"
                    >
                      Learn More
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PROPERTIES */}
      <section id="properties" className="border-t border-champagne/25 bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-[0.16em] text-champagne-dark uppercase">
                Verified Opportunities
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-emerald-dark sm:text-4xl">
                Explore Property Opportunities
              </h2>
              <p className="mt-3 text-base font-medium text-ink-muted">
                Discover carefully presented property opportunities across
                strategic locations. Explore the details, understand the purchase
                terms and request verification before making a decision.
              </p>
            </div>
            <Link
              href="/properties"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-emerald-brand px-6 py-3 text-sm font-bold text-white shadow-emerald-tint transition hover:bg-emerald-950"
            >
              View All Listings
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY Gennievest? */}
      <section className="relative overflow-hidden bg-emerald-eased py-24 text-white">
        {/* Subtle Transparent Architectural Background Overlay */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-house.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-20 mix-blend-luminosity"
          />
          <div className="bg-hero-scrim-eased absolute inset-0 opacity-85" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
              Why Gennievest?
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              The Gennievest Difference
            </h2>
            <p className="mt-4 text-base font-medium text-[#F7F4EA]/90">
              Your property decisions deserve more than a sales pitch. At
              Gennievest, the quality of a transaction begins long before payment
              and extends well beyond allocation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/15 bg-[#021C14]/65 p-7 shadow-emerald-tint backdrop-blur-md transition duration-300 hover:border-champagne/40 hover:bg-[#021C14]/80"
              >
                <CheckCircle2 size={24} className="text-champagne" />
                <h3 className="mt-4 text-lg font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed font-medium text-[#F7F4EA]/85">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR INVESTMENT PHILOSOPHY */}
      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <p className="text-sm font-bold tracking-[0.16em] text-champagne-dark uppercase">
              Our Investment Philosophy
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-emerald-dark sm:text-4xl">
              Every Property Decision Should Have a Purpose.
            </h2>
            <p className="mt-4 text-base leading-relaxed font-medium text-ink-muted">
              Not every property is right for every buyer. Whether you are
              building a family home, acquiring land for future development, or
              diversifying an investment portfolio, intelligent ownership begins
              with understanding what you are acquiring.
            </p>
            <Link
              href="/investment-guide"
              className="mt-8 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-champagne px-7 py-3.5 text-sm font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
            >
              Read the Investment Guide
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rounded-3xl border border-champagne/35 bg-surface p-8 shadow-emerald-tint lg:col-span-6">
            <h3 className="text-lg font-extrabold text-emerald-dark">
              7 Factors We Evaluate With Every Client:
            </h3>
            <ul className="mt-5 space-y-3.5">
              {philosophyChecklist.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm font-semibold text-ink"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-brand"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 7: CLIENT EXPERIENCES */}
      <section id="testimonials" className="border-t border-champagne/25 bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.16em] text-champagne-dark uppercase">
              Client Experiences
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-emerald-dark sm:text-4xl">
              Real People. Real Property Journeys.
            </h2>
            <p className="mt-3 text-base font-medium text-ink-muted">
              At Gennievest, we believe our clients&apos; experiences tell an
              important part of our story.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-champagne/40 bg-ivory p-8 shadow-emerald-tint sm:p-12">
            <div className="flex items-center gap-1 text-champagne">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#C6A15B" />
              ))}
            </div>
            <blockquote className="mt-5 max-w-3xl -indent-[0.45em] text-xl leading-relaxed font-bold text-emerald-dark sm:text-2xl">
              &ldquo;Gennievest walked us through every title verification check
              before we committed a single Naira. Their transparency from site
              inspection to physical allocation gave our family total peace of
              mind.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm font-bold text-ink-muted">
              Verified Client Story —{" "}
              <span className="text-emerald-brand">Enugu &amp; Asaba Portfolio</span>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 8: EDUCATIONAL RESOURCES */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-[0.16em] text-champagne-dark uppercase">
                Educational Resources
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-emerald-dark sm:text-4xl">
                Knowledge That Supports Better Property Decisions.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-brand bg-surface px-6 py-3 text-sm font-bold text-emerald-brand transition hover:bg-emerald-brand hover:text-white"
            >
              Explore Our Investment Insights
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {insightsArticles.slice(0, 3).map((article) => (
              <Link
                key={article.id}
                href="/insights"
                className="group rounded-2xl border border-champagne/35 bg-surface p-7 shadow-emerald-tint transition hover:-translate-y-1"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-champagne-dark uppercase">
                  <BookOpen size={14} />
                  {article.category}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-emerald-dark group-hover:text-emerald-brand">
                  {article.title}
                </h3>
                <p className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-emerald-brand">
                  Read Article <ArrowRight size={15} />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CONVERSION SECTION */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="bg-emerald-eased rounded-3xl p-8 text-white shadow-emerald-tint sm:p-14">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl leading-tight font-extrabold sm:text-4xl">
                  Your Next Property Decision Matters.
                </h2>
                <p className="mt-4 text-base leading-relaxed font-medium text-ivory/90 sm:text-lg">
                  Whether you are starting your property ownership journey or
                  expanding your investment portfolio, Gennievest is ready to
                  help you explore verified possibilities. Let&apos;s discuss
                  your property goals today.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-champagne px-8 py-4 text-base font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
              >
                <PhoneCall size={18} />
                Speak With Gennievest
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}