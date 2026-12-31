"use client";

import { ArrowRight, CheckCircle2, PlayCircle, Star, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onOpenApply: (courseName?: string) => void;
}

export function HeroSection({ onOpenApply }: HeroSectionProps) {
  return (
    <section className="hero-grid relative overflow-hidden border-b border-neutral-200 bg-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#e50914]/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-neutral-800 shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#e50914]" />
            <span>Africa&apos;s Leading Tech School</span>
            <Sparkles className="h-3.5 w-3.5 text-[#e50914]" />
          </div>

          <h1 className="font-display text-4xl font-black leading-[1.05] tracking-[-0.02em] text-[#1c1c1b] sm:text-5xl lg:text-[54px]">
            Launch your tech career with{" "}
            <span className="relative inline-block text-[#e50914]">
              AI-powered
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 -z-10 h-3 w-full bg-[#e50914]/12"
              />
            </span>{" "}
            skills.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            Join instructor-led, project-based bootcamps in{" "}
            <strong className="font-semibold text-neutral-900">
              AI, Software Development, Data, Cybersecurity, Cloud &amp; Design
            </strong>
            . Learn live online or in-person at our Lagos &amp; Abuja hackerspaces.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#courses"
              className="font-display inline-flex items-center justify-center gap-2 rounded-md bg-[#e50914] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-[#e50914]/20 transition-all hover:bg-[#c20710] hover:shadow-lg"
            >
              Explore Programmes
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              onClick={() => onOpenApply()}
              className="font-display inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#1c1c1b] bg-white px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#1c1c1b] transition-colors hover:bg-[#1c1c1b] hover:text-white cursor-pointer"
            >
              <PlayCircle className="h-4 w-4" />
              Book Free Consultation
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-neutral-200 pt-6">
            <div className="flex items-center gap-1.5">
              <div className="flex items-center text-[#e50914]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#1c1c1b]">4.5/5</span>
              <span className="text-xs text-neutral-500">on Course Report</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-neutral-700">
              <CheckCircle2 className="h-4 w-4 text-[#e50914]" />
              <span>
                <strong className="font-bold text-[#1c1c1b]">50,000+</strong> graduates trained
              </span>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-[#1c1c1b] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
              alt="Students collaborating inside Precious Tech Academy bootcamp hackerspace"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/75 px-4 py-3 text-white backdrop-blur-md">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#ff6b72]">
                  Live Cohort Enrollment
                </p>
                <p className="text-sm font-bold">Lagos · Abuja · Remote Online</p>
              </div>
              <span className="shrink-0 rounded-lg bg-[#e50914] px-3 py-1.5 text-xs font-bold">
                100% Practical
              </span>
            </div>
          </div>

          <div className="absolute -left-4 top-6 hidden rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-lg sm:block">
            <p className="text-xs font-semibold text-neutral-500">Placement Support</p>
            <p className="text-lg font-extrabold text-[#1c1c1b]">85% Career Rate</p>
          </div>

          <div className="absolute -right-3 -top-4 hidden rounded-xl bg-[#1c1c1b] px-4 py-2.5 text-white shadow-lg sm:block">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              AI-Native Curriculum
            </p>
            <p className="text-sm font-bold text-white">5+ Real Projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}
