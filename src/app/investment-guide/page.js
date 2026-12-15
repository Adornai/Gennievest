import Link from "next/link";
import { BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const guideCategories = [
  {
    code: "A",
    title: "Real Estate for Beginners",
    topics: [
      "How to buy your first plot of land.",
      "What to know before acquiring property.",
      "Understanding the property ownership process.",
      "How to budget for property acquisition.",
    ],
  },
  {
    code: "B",
    title: "Property Documentation",
    topics: [
      "Understanding Deeds of Assignment.",
      "Understanding Registered Survey Plans.",
      "Understanding Certificates of Occupancy (C-of-O).",
      "Why title verification matters.",
      "The importance of independent legal and professional checks.",
    ],
  },
  {
    code: "C",
    title: "Investment Strategies",
    topics: [
      "What is land banking?",
      "Land banking versus buy-and-build.",
      "How to evaluate a property location.",
      "Property portfolio diversification.",
      "Understanding capital appreciation.",
      "Factors that affect property demand.",
    ],
  },
  {
    code: "D",
    title: "Wealth and Asset Ownership",
    topics: [
      "Why people consider real estate for long-term wealth building.",
      "Building a property portfolio gradually.",
      "Real estate and generational wealth.",
      "How to evaluate investment risk.",
    ],
  },
  {
    code: "E",
    title: "Market Insights",
    topics: [
      "Enugu real estate market developments.",
      "Asaba real estate market developments.",
      "Infrastructure and property demand.",
      "Emerging locations and development trends.",
    ],
  },
];

export const metadata = {
  title: "Real Estate Investment Guide Nigeria | Gennievest",
  description:
    "Make Informed Decisions. Build With Purpose. Practical Nigerian real estate guides covering land documentation, land banking, due diligence, and wealth building.",
};

export default function InvestmentGuidePage() {
  return (
    <div className="min-h-svh bg-ivory">
      <Navbar />

      <section className="bg-emerald-eased py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
            Property Education
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Make Informed Decisions. Build With Purpose.
          </h1>
          <p className="mt-4 max-w-2xl text-base font-medium text-ivory/90 sm:text-lg">
            Whether you are a first-time buyer or an experienced investor,
            understanding real estate documentation, strategy, and due diligence
            is essential to making better property decisions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {guideCategories.map((cat) => (
            <div
              key={cat.code}
              className="flex flex-col justify-between rounded-3xl border border-champagne/35 bg-surface p-8 shadow-emerald-tint"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-champagne font-mono text-sm font-extrabold text-emerald-950">
                    {cat.code}
                  </span>
                  <h2 className="text-xl font-extrabold text-emerald-dark">
                    {cat.title}
                  </h2>
                </div>

                <ul className="mt-6 space-y-3">
                  {cat.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2.5 text-sm font-semibold text-ink-muted"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-emerald-brand"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-ivory-dark pt-4">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-brand hover:text-champagne-dark"
                >
                  <BookOpen size={15} />
                  Explore Related Articles
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Official Guidance Note */}
        <div className="bg-emerald-eased mt-16 rounded-3xl p-8 text-white shadow-emerald-tint sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-extrabold">
                Need guidance on your next property decision?
              </h3>
              <p className="mt-2 text-base font-medium text-ivory/90">
                Gennievest is ready to help you explore your options and verify
                every step before you commit.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-champagne px-7 py-3.5 text-sm font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
            >
              Request Free Buyer Guidance
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}