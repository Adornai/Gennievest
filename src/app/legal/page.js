import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Legal, Privacy Policy & Property Disclaimer | Gennievest",
  description:
    "Privacy Policy (NDPA 2023), Terms & Conditions, and Property Information & Investment Disclaimer for Gennievest Properties Company Limited.",
};

export default function LegalPage() {
  return (
    <div className="min-h-svh bg-ivory">
      <Navbar />

      <section className="bg-emerald-eased py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-bold tracking-[0.16em] text-champagne uppercase">
            Governance &amp; Transparency
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">
            Legal &amp; Customer Information
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-12 px-6 py-16 lg:px-10">
        {/* Property Information & Investment Disclaimer */}
        <section
          id="disclaimer"
          className="rounded-3xl border border-champagne/40 bg-surface p-8 shadow-emerald-tint sm:p-10"
        >
          <h2 className="text-2xl font-extrabold text-emerald-dark">
            PROPERTY INFORMATION &amp; INVESTMENT DISCLAIMER
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed font-medium text-ink-muted sm:text-base">
            <p>
              All property information published on the Gennievest Properties
              Company Limited website is provided for general informational
              purposes and should be confirmed before any purchase decision.
            </p>
            <p>
              Property prices, availability, payment arrangements, development
              status and documentation details may change.
            </p>
            <p>
              Prospective buyers are encouraged to conduct appropriate
              independent legal, survey and other professional due diligence
              before entering into a property transaction.
            </p>
            <p>
              Any discussion of investment potential, market appreciation or
              future development prospects represents information or opinion
              based on available circumstances and should not be interpreted as
              a guarantee of investment returns.
            </p>
            <p>
              Past market performance does not guarantee future results.
              Gennievest Properties Company Limited encourages informed property
              ownership and responsible investment decisions.
            </p>
          </div>
        </section>

        {/* Privacy Policy (Nigeria Data Protection Act 2023) */}
        <section
          id="privacy"
          className="rounded-3xl border border-champagne/40 bg-surface p-8 shadow-emerald-tint sm:p-10"
        >
          <h2 className="text-2xl font-extrabold text-emerald-dark">
            Privacy Policy (NDPA 2023 Aligned)
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed font-medium text-ink-muted sm:text-base">
            <p>
              <strong>1. Personal Data We Collect:</strong> When you submit an
              enquiry, request an inspection, or book a consultation, we
              collect your full name, telephone/WhatsApp number, email address,
              and property preferences.
            </p>
            <p>
              <strong>2. Lawful Basis &amp; Purpose:</strong> In compliance with
              the Nigeria Data Protection Act (NDPA) 2023, we process your data
              strictly on the basis of your explicit consent and pre-contractual
              steps to respond to property enquiries, arrange site inspections,
              and provide requested investment information.
            </p>
            <p>
              <strong>3. Retention &amp; Security:</strong> Enquiry records are
              retained only for as long as necessary to fulfill your request or
              satisfy statutory record-keeping obligations, protected by
              access controls and encrypted connections (HTTPS).
            </p>
            <p>
              <strong>4. Your Data Subject Rights:</strong> You may request
              access to, correction of, or deletion of your personal data—or
              withdraw marketing consent at any time—by contacting{" "}
              <span className="font-bold text-emerald-brand">
                info@Gennievest.com
              </span>
              .
            </p>
          </div>
        </section>

        {/* Terms & Conditions */}
        <section
          id="terms"
          className="rounded-3xl border border-champagne/40 bg-surface p-8 shadow-emerald-tint sm:p-10"
        >
          <h2 className="text-2xl font-extrabold text-emerald-dark">
            Terms &amp; Conditions
          </h2>
          <p className="mt-4 text-sm leading-relaxed font-medium text-ink-muted sm:text-base">
            Use of Gennievest.com constitutes acceptance of these terms.
            Published listings do not constitute a binding contractual offer;
            formal acquisition terms are governed exclusively by executed offer
            letters, contracts of sale, and deeds of assignment verified with
            Gennievest Properties Company Limited.
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}