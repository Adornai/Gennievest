import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  CheckCircle2,
  FileCheck2,
  ArrowLeft,
  CalendarCheck,
  MessageSquare,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties, companyInfo } from "@/data/gennievestData";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);

  if (!property) {
    return { title: "Property Not Found" };
  }

  return {
    title: `${property.title} (${property.location})`,
    description: `${property.overview} Verified Price: ${property.price}. Title: ${property.titleDocument}.`,
    alternates: {
      canonical: `/properties/${property.slug}`,
    },
    openGraph: {
      title: `${property.title} | ${companyInfo.name}`,
      description: `${property.category} in ${property.location} — ${property.price}. ${property.titleDocument}.`,
      url: `https://GennieVest.com/properties/${property.slug}`,
      images: [
        {
          url: property.image,
          width: 1200,
          height: 630,
          alt: `${property.title} in ${property.location}`,
        },
      ],
    },
  };
}

export default async function PropertyDetailPage({ params }) {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);

  if (!property) {
    notFound();
  }

  const listingSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.overview,
    url: `https://GennieVest.com/properties/${property.slug}`,
    image: `https://GennieVest.com${property.image}`,
    offers: {
      "@type": "Offer",
      price: property.priceValue,
      priceCurrency: "NGN",
      availability:
        property.availability.toLowerCase() === "available"
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      seller: {
        "@type": "RealEstateAgent",
        name: companyInfo.name,
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: property.city,
      addressCountry: "NG",
    },
  };

  return (
    <div className="min-h-svh bg-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(listingSchema),
        }}
      />

      <Navbar />

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-brand hover:text-champagne-dark"
        >
          <ArrowLeft size={16} />
          Back to All Properties
        </Link>

        {/* Header Summary */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-champagne/35 bg-surface shadow-emerald-tint lg:col-span-7">
            <img
              src={property.image}
              alt={`${property.title} in ${property.location}`}
              className="h-[340px] w-full object-cover sm:h-[440px]"
            />
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-champagne/35 bg-surface p-8 shadow-emerald-tint lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-champagne px-3.5 py-1 text-xs font-extrabold text-emerald-950 uppercase">
                {property.availability}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-emerald-dark">
                {property.title}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-emerald-brand">
                <MapPin size={16} className="text-champagne-dark" />
                {property.location}
              </p>

              <div className="numeric-slashed mt-6 rounded-2xl bg-ivory p-5 font-mono">
                <p className="text-xs font-bold text-ink-muted uppercase">
                  Verified Current Price
                </p>
                <p className="mt-1 text-3xl font-extrabold text-emerald-dark">
                  {property.price}
                </p>
                <p className="mt-1 text-sm font-semibold text-emerald-brand">
                  {property.category} • {property.plotSize}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Link
                href={`/contact?property=${encodeURIComponent(property.title)}`}
                className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-emerald-brand px-6 py-3.5 text-sm font-bold text-white shadow-emerald-tint transition hover:bg-emerald-950"
              >
                <CalendarCheck size={18} />
                Request an Inspection
              </Link>
              <Link
                href={`/contact?property=${encodeURIComponent(property.title)}&type=consultation`}
                className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-champagne px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
              >
                <MessageSquare size={18} />
                Speak With a Consultant
              </Link>
            </div>
          </div>
        </div>

        {/* Detailed Blueprint Sections */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-3xl border border-champagne/35 bg-surface p-8 shadow-emerald-tint">
              <h2 className="text-2xl font-extrabold text-emerald-dark">
                Property Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed font-medium text-ink-muted">
                {property.overview}
              </p>

              <h3 className="mt-8 text-xl font-extrabold text-emerald-dark">
                Location Advantages
              </h3>
              <ul className="mt-4 space-y-3">
                {property.locationAdvantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2.5 text-sm font-semibold text-ink">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-brand" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-xl font-extrabold text-emerald-dark">
                Property Features
              </h3>
              <ul className="mt-4 space-y-3">
                {property.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm font-semibold text-ink">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-brand" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-champagne/35 bg-surface p-7 shadow-emerald-tint">
              <div className="flex items-center gap-2 text-emerald-brand">
                <FileCheck2 size={22} />
                <h2 className="text-lg font-extrabold text-emerald-dark">
                  Documentation &amp; Title
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed font-bold text-emerald-dark">
                {property.titleDocument}
              </p>
              <p className="mt-2 text-xs leading-relaxed font-medium text-ink-muted">
                Prospective buyers are encouraged to conduct independent legal
                and survey verification prior to commitment.
              </p>
            </div>

            <div className="rounded-3xl border border-champagne/35 bg-surface p-7 shadow-emerald-tint">
              <h2 className="text-lg font-extrabold text-emerald-dark">
                Purchase Information
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-ink-muted">Current Price</dt>
                  <dd className="numeric-slashed font-mono font-bold text-emerald-dark">
                    {property.price}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-muted">Documentation Charges</dt>
                  <dd className="font-bold text-ink">{property.documentationCharges}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-muted">Payment Structure</dt>
                  <dd className="font-bold text-ink">{property.paymentOptions}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-muted">Availability</dt>
                  <dd className="font-bold text-emerald-brand">{property.availability}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}