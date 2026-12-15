"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Home,
  KeyRound,
  Tag,
  TrendingUp,
  Search,
} from "lucide-react";
import Navbar from "./Navbar";

const searchTabs = [
  { id: "buy", label: "Buy", icon: Home },
  { id: "rent", label: "Rent", icon: KeyRound },
  { id: "sell", label: "Sell", icon: Tag },
  { id: "invest", label: "Invest", icon: TrendingUp },
];

export default function Hero({ onSearch }) {
  const [activeTab, setActiveTab] = useState("buy");
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.({ category: activeTab, query });
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-ivory pb-20">
      {/* Rule #15: Full screen proportioned in svh + Rule #6: Eased gradients */}
      <div className="relative flex min-h-[84svh] flex-col justify-between overflow-hidden bg-emerald-eased text-white">
        {/* Background Architectural House Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-house.jpg"
            alt="Modern luxury architectural residence"
            className="h-full w-full object-cover object-right opacity-55 lg:opacity-75"
          />
          <div className="bg-hero-scrim-eased absolute inset-0" />
        </div>

        {/* Top Navbar */}
        <Navbar />

        {/* Hero Main Content Grid — Rule #1: Same max-w-7xl alignment line */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-8 px-6 pt-8 pb-24 lg:grid-cols-12 lg:px-10 lg:pt-10 lg:pb-28">
          {/* Left Headline & Urgency CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-w-0 lg:col-span-6 lg:pb-10"
          >
            {/* Rule #14: Urgency in words */}
            <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
              Limited Q4 Prime Allocation Open
            </p>
            <h1 className="mt-3 text-4xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Own Your Verified <br />
              <span className="text-champagne">Legacy Property</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed font-medium text-ivory/90 sm:text-lg">
              Secure high-appreciation homes and C-of-O verified estate plots
              before phase-one prices close.
            </p>

            {/* Rule #5: Buttons stay strictly on one line */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#properties"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-champagne px-7 py-3.5 text-sm font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
              >
                Explore Available Units
                <ArrowRight size={18} />
              </Link>
              <Link
                href="#contact"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-champagne/60 bg-emerald-950/60 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:border-champagne hover:bg-emerald-950"
              >
                Schedule Site Visit
              </Link>
            </div>
          </motion.div>

          {/* Right Human Portrait — Rule #3: GPU-only transform animation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="relative mx-auto flex min-w-0 justify-center lg:col-span-6 lg:justify-end"
          >
            <div className="relative flex h-[360px] w-[310px] items-end justify-center sm:h-[440px] sm:w-[380px] lg:h-[490px] lg:w-[430px]">
              <img
                src="/images/agent.png"
                alt="Gennievest Properties Lead Consultant"
                className="max-h-full w-auto object-contain object-bottom drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Rule #8: Overlapping Search Card fades as a single unified group */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
        className="relative z-20 mx-auto -mt-16 max-w-4xl px-6"
      >
        <div className="rounded-2xl border border-champagne/35 bg-surface p-5 shadow-emerald-tint sm:p-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-around gap-2 border-b border-ivory-dark pb-4">
            {searchTabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap px-4 py-2 text-sm font-bold transition ${
                    isSelected
                      ? "text-emerald-brand"
                      : "text-ink-muted hover:text-emerald-dark"
                  }`}
                >
                  <Icon
                    size={18}
                    className={
                      isSelected ? "text-emerald-brand" : "text-champagne-dark"
                    }
                  />
                  {tab.label}
                  {isSelected && (
                    <motion.div
                      layoutId="activeSearchTab"
                      transition={{ duration: 0.25 }}
                      className="absolute right-0 -bottom-4 left-0 h-0.5 bg-emerald-brand"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Input & Single-Line Submit Button */}
          <form
            onSubmit={handleSearch}
            className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-emerald-brand"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search by location, city or property type"
                placeholder="Search by location, city or property type..."
                className="w-full rounded-xl border border-ivory-dark bg-ivory/70 py-3.5 pr-4 pl-11 text-sm font-medium text-ink placeholder-ink-muted/75 transition focus:border-emerald-brand focus:bg-surface"
              />
            </div>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-emerald-brand px-8 py-3.5 text-sm font-bold text-white shadow-emerald-tint transition hover:bg-emerald-dark"
            >
              Find My Home
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}