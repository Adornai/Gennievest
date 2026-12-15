"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Insights", href: "/insights" },
];

export default function Navbar({ transparent = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className={`relative z-30 w-full ${
        transparent
          ? "bg-transparent"
          : "bg-emerald-eased border-b border-white/10 shadow-emerald-tint"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
        {/* Left: Stacked Brand Logo */}
        <Link
          href="/"
          className="group flex shrink-0 flex-col items-center text-center whitespace-nowrap text-white"
        >
          <img
            src="/images/logo.png"
            alt="Gennievest Properties Logo"
            className="h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <span className="mt-1 block text-xs leading-none font-extrabold tracking-[0.18em] text-white sm:text-sm">
            Gennievest
          </span>
          <span className="mt-0.5 block text-[8px] leading-none font-bold tracking-[0.24em] text-[#E6DFC8] uppercase sm:text-[9px]">
            PROPERTIES LTD
          </span>
        </Link>

        {/* Center: Clean 4-Item Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap py-1 text-sm font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-1 left-0 h-[2px] rounded-full bg-white" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Refined Warm Ivory "Contact Us" Button */}
        <div className="hidden items-center gap-3.5 md:flex">
          <ThemeToggle />
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#FAF8F2] px-6 py-2.5 text-xs font-extrabold tracking-wide text-[#043927] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:text-sm"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex shrink-0 items-center justify-center rounded-lg p-2 text-white"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-emerald-950/95 px-6 py-5 backdrop-blur-md md:hidden">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-semibold text-white/90 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-[#FAF8F2] px-5 py-3 text-sm font-extrabold text-[#043927]"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}