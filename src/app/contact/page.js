"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { companyInfo } from "@/data/gennievestData";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const preselectedProperty = searchParams.get("property") || "";
  const preselectedService = searchParams.get("service") || "Land acquisition";

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    interest: preselectedService,
    budget: "₦10 million – ₦50 million",
    location: "Enugu",
    notes: preselectedProperty
      ? `I would like more details and inspection arrangements for: ${preselectedProperty}`
      : "",
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Builds a pre-filled WhatsApp message so users can also send immediately
  const whatsappText = encodeURIComponent(
    `Hello Gennievest Properties,\nName: ${formData.fullName || "Prospective Client"}\nInterest: ${formData.interest}\nBudget: ${formData.budget}\nPreferred Location: ${formData.location}\nNotes: ${formData.notes}`
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left Contact Information */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-3xl border border-champagne/35 bg-surface p-8 shadow-emerald-tint">
          <h2 className="text-2xl font-extrabold text-emerald-dark">
            Official Contact Channels
          </h2>
          <p className="mt-2 text-sm font-medium text-ink-muted">
            Reach our advisory desk directly for property verification,
            inspection bookings, or investment consultations.
          </p>

          <dl className="mt-6 space-y-5 text-sm">
            <div className="flex items-start gap-3.5">
              <PhoneCall size={18} className="mt-0.5 shrink-0 text-emerald-brand" />
              <div>
                <dt className="font-bold text-emerald-dark">Telephone &amp; WhatsApp</dt>
                <dd className="numeric-slashed mt-0.5 font-mono font-semibold text-ink-muted">
                  {companyInfo.phone}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail size={18} className="mt-0.5 shrink-0 text-emerald-brand" />
              <div>
                <dt className="font-bold text-emerald-dark">Official Email</dt>
                <dd className="mt-0.5 font-semibold text-ink-muted">
                  {companyInfo.email}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin size={18} className="mt-0.5 shrink-0 text-emerald-brand" />
              <div>
                <dt className="font-bold text-emerald-dark">Operating Markets</dt>
                <dd className="mt-0.5 font-semibold text-ink-muted">
                  Enugu &amp; Asaba, Nigeria
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock size={18} className="mt-0.5 shrink-0 text-emerald-brand" />
              <div>
                <dt className="font-bold text-emerald-dark">Business Hours</dt>
                <dd className="mt-0.5 font-semibold text-ink-muted">
                  Monday – Friday: 8:30 AM – 5:30 PM <br />
                  Saturday: Site Inspections by Appointment
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8 border-t border-ivory-dark pt-6">
            <a
              href={`https://wa.me/${companyInfo.whatsapp}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-champagne px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-gold-tint transition hover:bg-champagne-light"
            >
              <MessageSquare size={18} />
              Direct WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Right Consultation Form */}
      <div className="rounded-3xl border border-champagne/35 bg-surface p-8 shadow-emerald-tint sm:p-10 lg:col-span-7">
        <h2 className="text-2xl font-extrabold text-emerald-dark">
          Speak With a Property Consultant
        </h2>
        <p className="mt-2 text-sm font-medium text-ink-muted">
          Tell us what you&apos;re looking for, and our team will follow up
          with verified options.
        </p>

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-emerald-brand/30 bg-emerald-100/60 p-8">
            <CheckCircle2 size={32} className="text-emerald-brand" />
            <h3 className="mt-3 text-xl font-extrabold text-emerald-dark">
              Enquiry Prepared Successfully
            </h3>
            <p className="mt-2 text-sm leading-relaxed font-medium text-ink">
              Thank you, <strong>{formData.fullName}</strong>. Your property
              enquiry for <strong>{formData.location}</strong> (
              {formData.interest}) is ready. You can also forward it straight to
              our WhatsApp desk for immediate response:
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${companyInfo.whatsapp}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-emerald-brand px-6 py-3 text-sm font-bold text-white"
              >
                Send via WhatsApp Now
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="rounded-full border border-emerald-brand px-6 py-3 text-sm font-bold text-emerald-brand"
              >
                Edit Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="block text-sm font-bold text-emerald-dark">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder="Enter your full name"
                className="mt-1.5 w-full rounded-xl border border-ivory-dark bg-ivory/60 px-4 py-3 text-sm font-medium text-ink focus:border-emerald-brand focus:bg-surface"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-emerald-dark">
                Phone / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+234 800 000 0000"
                className="numeric-slashed mt-1.5 w-full rounded-xl border border-ivory-dark bg-ivory/60 px-4 py-3 font-mono text-sm font-medium text-ink focus:border-emerald-brand focus:bg-surface"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-bold text-emerald-dark">
                  What are you interested in?
                </label>
                <select
                  value={formData.interest}
                  onChange={(e) =>
                    setFormData({ ...formData, interest: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-ivory-dark bg-ivory/60 px-4 py-3 text-sm font-semibold text-ink focus:border-emerald-brand focus:bg-surface"
                >
                  <option>Land acquisition</option>
                  <option>Residential &amp; commercial property</option>
                  <option>Land banking / investment</option>
                  <option>Property inspection</option>
                  <option>Investment consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-emerald-dark">
                  Estimated Investment Budget
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  className="numeric-slashed mt-1.5 w-full rounded-xl border border-ivory-dark bg-ivory/60 px-4 py-3 font-mono text-sm font-semibold text-ink focus:border-emerald-brand focus:bg-surface"
                >
                  <option>Below ₦2 million</option>
                  <option>₦2 million – ₦10 million</option>
                  <option>₦10 million – ₦50 million</option>
                  <option>₦50 million – ₦150 million</option>
                  <option>Above ₦150 million</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-emerald-dark">
                Preferred Location
              </label>
              <select
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-ivory-dark bg-ivory/60 px-4 py-3 text-sm font-semibold text-ink focus:border-emerald-brand focus:bg-surface"
              >
                <option>Enugu</option>
                <option>Asaba</option>
                <option>Other Nigerian Growth Corridors</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-emerald-dark">
                Additional Information
              </label>
              <textarea
                rows={4}
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="Share your timeline, preferred payment structure, or questions..."
                className="mt-1.5 w-full rounded-xl border border-ivory-dark bg-ivory/60 px-4 py-3 text-sm font-medium text-ink focus:border-emerald-brand focus:bg-surface"
              />
            </div>

            {/* NDPA 2023 Consent Checkbox */}
            <label className="flex items-start gap-3 text-xs leading-relaxed font-medium text-ink-muted">
              <input
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) =>
                  setFormData({ ...formData, consent: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-champagne text-emerald-brand"
              />
              <span>
                I consent to Gennievest Properties Company Limited processing my
                contact details to respond to this property enquiry in
                accordance with the Privacy Policy (NDPA 2023).
              </span>
            </label>

            <button
              type="submit"
              className="w-full whitespace-nowrap rounded-full bg-emerald-brand px-8 py-4 text-sm font-bold text-white shadow-emerald-tint transition hover:bg-emerald-950"
            >
              Prepare &amp; Submit Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-svh bg-ivory">
      <Navbar />

      <section className="bg-emerald-eased py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
            Contact Us
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Let&apos;s Discuss Your Property Goals.
          </h1>
          <p className="mt-4 max-w-2xl text-base font-medium text-ivory/90 sm:text-lg">
            Whether you are interested in acquiring your first property,
            exploring investment opportunities or expanding your portfolio, our
            team is ready to assist.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <Suspense fallback={<div className="p-8 text-sm font-bold">Loading enquiry form...</div>}>
          <ContactFormContent />
        </Suspense>
      </section>

      <Footer />
    </div>
  );
}