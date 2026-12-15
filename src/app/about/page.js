import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield, Target, Eye } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const coreValues = [
  {
    name: "Integrity",
    desc: "Honest representation of every property, title status, and transaction term.",
  },
  {
    name: "Transparency",
    desc: "Clear communication of prices, statutory fees, and documentation procedures upfront.",
  },
  {
    name: "Excellence",
    desc: "Institutional-grade advisory and disciplined due diligence at every stage.",
  },
  {
    name: "Accountability",
    desc: "Standing behind our commitments from initial inspection through physical allocation.",
  },
  {
    name: "Innovation",
    desc: "Modern digital access, structured payment plans, and forward-looking market analysis.",
  },
  {
    name: "Client Commitment",
    desc: "Long-term relationships built around your financial security and generational legacy.",
  },
];

export const metadata = {
  title: "About Us",
  description: "Learn about GennieVest Properties Company Limited, our mission, vision, and commitment to verified property ownership in Nigeria.",
};

export default function AboutPage() {
  return (
    <div className="min-h-svh bg-ivory">
      <Navbar />

      {/* Page Hero */}
      <section className="bg-emerald-eased py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
            About Gennievest
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Beyond Properties, We Build Legacies.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed font-medium text-ivory/90 sm:text-lg">
            We don&apos;t just sell properties. We build informed property owners.
          </p>
        </div>
      </section>

      {/* Who We Are & Our Story */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-3xl font-extrabold text-emerald-dark">
              Who We Are
            </h2>
            <p className="text-base leading-relaxed font-medium text-ink-muted">
              Gennievest Properties Company Limited is a premium real estate
              investment and wealth-building company committed to helping
              individuals, families and investors navigate property ownership
              through informed decisions and strategic opportunities.
            </p>
            <p className="text-base leading-relaxed font-medium text-ink-muted">
              We recognise that acquiring property is one of the most
              significant financial decisions many people will make. That is why
              our approach extends beyond presenting properties for sale—we
              focus on understanding our clients&apos; objectives, providing
              relevant information, encouraging proper due diligence and
              facilitating property transactions through transparent and
              professional processes.
            </p>

            <h2 className="pt-6 text-3xl font-extrabold text-emerald-dark">
              Our Story
            </h2>
            <p className="text-base leading-relaxed font-medium text-ink-muted">
              Every lasting institution begins with a vision. Gennievest was
              established around the belief that property ownership should be
              approached with knowledge, integrity and a long-term perspective.
              We are building a company that sees beyond individual transactions
              and recognises the bigger picture: ownership, opportunity, wealth
              creation and legacy.
            </p>
          </div>

          {/* Mission & Vision Cards */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-champagne/40 bg-surface p-8 shadow-emerald-tint">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-brand">
                <Target size={24} />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-emerald-dark">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed font-medium text-ink-muted">
                To empower individuals, families and investors with credible real
                estate opportunities, professional guidance and strategic
                property solutions that support informed ownership and long-term
                wealth creation.
              </p>
            </div>

            <div className="rounded-3xl border border-champagne/40 bg-surface p-8 shadow-emerald-tint">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-brand">
                <Eye size={24} />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-emerald-dark">
                Our Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed font-medium text-ink-muted">
                To become a trusted and respected real estate investment and
                wealth-building company, recognised for integrity, excellence,
                innovation and its contribution to generational wealth creation.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.16em] text-champagne-dark uppercase">
              Institutional Standards
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-emerald-dark">
              Our Core Values
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((val) => (
              <div
                key={val.name}
                className="rounded-2xl border border-champagne/35 bg-surface p-6 shadow-emerald-tint"
              >
                <div className="flex items-center gap-2.5 text-emerald-brand">
                  <Shield size={20} className="text-champagne-dark" />
                  <h3 className="text-lg font-extrabold text-emerald-dark">
                    {val.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed font-medium text-ink-muted">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy Banner */}
        <div className="bg-emerald-eased mt-20 rounded-3xl p-8 text-white shadow-emerald-tint sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-champagne uppercase">
                Our Philosophy
              </p>
              <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                We don&apos;t just sell properties. We build informed property
                owners.
              </h3>
            </div>
            <Link
              href="/properties"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-champagne px-7 py-3.5 text-sm font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
            >
              Explore Verified Properties
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}