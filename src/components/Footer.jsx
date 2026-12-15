import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-champagne/30 bg-emerald-950 text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex flex-col items-center text-center">
              <img
                src="/images/logo.png"
                alt="Gennievest Properties Logo"
                className="h-14 w-14 object-contain"
              />
              <p className="mt-1.5 text-lg leading-none font-extrabold tracking-[0.18em] text-white">
                Gennievest
              </p>
              <p className="mt-1 text-[10px] leading-none font-bold tracking-[0.22em] text-champagne uppercase">
                Properties Company Limited
              </p>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold tracking-wider text-champagne uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li><Link href="/" className="hover:text-champagne">Home</Link></li>
              <li><Link href="/about" className="hover:text-champagne">About Us</Link></li>
              <li><Link href="/properties" className="hover:text-champagne">Properties</Link></li>
              <li><Link href="/services" className="hover:text-champagne">Our Services</Link></li>
              <li><Link href="/investment-guide" className="hover:text-champagne">Investment Guide</Link></li>
              <li><Link href="/insights" className="hover:text-champagne">Insights</Link></li>
            </ul>
          </div>

          {/* Information & Legal Links */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-extrabold tracking-wider text-champagne uppercase">
              Information &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li><Link href="/contact" className="hover:text-champagne">Contact Us</Link></li>
              <li><Link href="/legal#privacy" className="hover:text-champagne">Privacy Policy</Link></li>
              <li><Link href="/legal#terms" className="hover:text-champagne">Terms &amp; Conditions</Link></li>
              <li><Link href="/legal#disclaimer" className="hover:text-champagne">Property Disclaimer</Link></li>
            </ul>
            <p className="mt-6 text-sm font-medium text-ivory/80">
              Follow Gennievest on social media — <span className="text-champagne">Gennievest.com</span>
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-champagne/20 pt-8 text-center text-sm font-medium text-ivory/75 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Gennievest Properties Company Limited. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 text-xs text-ivory/70">
            Independent legal and survey due diligence is encouraged prior to acquisition.
          </p>
        </div>
      </div>
    </footer>
  );
}