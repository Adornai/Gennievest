import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services } from "@/data/gennievestData";

export const metadata = {
  title: "Our Services",
  description: "Real estate sales, land acquisition, investment advisory, property management, and development services by Gennievest Properties.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-svh bg-ivory">
      <Navbar />

      <section className="bg-emerald-eased py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
            Our Services
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Strategic Real Estate Solutions.
          </h1>
          <p className="mt-4 max-w-2xl text-base font-medium text-ivory/90 sm:text-lg">
            Whether acquiring your first plot, expanding an investment
            portfolio, or seeking asset management, our processes prioritize
            verification, clarity, and long-term value.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-3xl border border-champagne/35 bg-surface p-8 shadow-emerald-tint"
            >
              <div>
                <span className="numeric-slashed inline-block rounded-lg bg-emerald-100 px-3 py-1 font-mono text-xs font-extrabold text-emerald-dark">
                  0{index + 1}
                </span>
                <h2 className="mt-4 text-2xl font-extrabold text-emerald-dark">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed font-medium text-ink-muted">
                  {service.fullDesc}
                </p>
              </div>

              <div className="mt-8 border-t border-ivory-dark pt-5">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-emerald-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-950"
                >
                  Enquire About {service.title}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl border border-champagne/40 bg-surface p-8 text-center shadow-emerald-tint sm:p-12">
          <h3 className="text-2xl font-extrabold text-emerald-dark sm:text-3xl">
            Discuss Your Property Requirements.
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-base font-medium text-ink-muted">
            Tell our advisory team your budget, preferred location, and
            investment timeline for tailored recommendations.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-champagne px-8 py-3.5 text-sm font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
          >
            Speak With a Consultant
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}