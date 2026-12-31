"use client";

import { useState } from "react";
import { ChevronDown, Menu, X, MapPin, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

interface NavbarProps {
  onOpenApply: (courseName?: string) => void;
}

const NAV_LINKS = [
  { label: "Courses", href: "#courses" },
  { label: "Method", href: "#method" },
  { label: "Hackerspaces", href: "#hackerspaces" },
  { label: "Success Stories", href: "#stories" },
  { label: "For Business", href: "#business" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onOpenApply }: NavbarProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {bannerVisible && (
        <div className="bg-[#1c1c1b] text-white text-xs sm:text-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#e50914] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                Cohort Open
              </span>
              <span className="text-neutral-200">
                Save up to <strong className="text-white">20%</strong> on AI &amp; Software Engineering bootcamps in Lagos, Abuja &amp; Online.
              </span>
              <button
                onClick={() => onOpenApply("AI Developer Bootcamp")}
                className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-4 hover:text-[#e50914] transition-colors cursor-pointer"
              >
                Claim Offer <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss announcement"
              className="shrink-0 rounded p-1 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <nav className="border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <a href="#" className="shrink-0" aria-label="Precious Tech Academy Home">
              <Logo />
            </a>

            <div className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-neutral-700 transition-colors hover:text-[#e50914]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-semibold text-neutral-700">
              <MapPin className="h-3.5 w-3.5 text-[#e50914]" />
              Nigeria
              <ChevronDown className="h-3 w-3 text-neutral-400" />
            </span>

            <a
              href="#advisor"
              className="font-display rounded-md border-2 border-[#1c1c1b] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#1c1c1b] transition-colors hover:bg-[#1c1c1b] hover:text-white"
            >
              Talk to Advisor
            </a>

            <button
              onClick={() => onOpenApply()}
              className="font-display rounded-md bg-[#e50914] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-white shadow-sm transition-all hover:bg-[#c20710] cursor-pointer"
            >
              Apply Now
            </button>
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex items-center justify-center rounded-lg border border-neutral-200 p-2 text-neutral-800 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-neutral-800 hover:bg-neutral-100"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-neutral-100 pt-3">
                <a
                  href="#advisor"
                  onClick={() => setMobileOpen(false)}
                  className="w-full rounded-lg border border-neutral-300 py-2.5 text-center text-sm font-semibold text-[#1c1c1b]"
                >
                  Talk to Advisor
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenApply();
                  }}
                  className="w-full rounded-lg bg-[#e50914] py-2.5 text-center text-sm font-bold text-white cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
