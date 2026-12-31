"use client";

import { MapPin, Clock, ArrowRight, Globe2, Check } from "lucide-react";
import { HACKERSPACES } from "@/data/site-data";

interface HackerspacesSectionProps {
  onOpenApply: (courseName?: string) => void;
}

export function HackerspacesSection({ onOpenApply }: HackerspacesSectionProps) {
  return (
    <section id="hackerspaces" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e50914]">
              Locations in Nigeria
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1c1c1b] sm:text-4xl">
              Visit a Precious Tech Academy Hackerspace near you
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Experience our collaborative coding campuses across Lagos and Abuja — or join live from anywhere in Nigeria.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {HACKERSPACES.map((space) => (
            <div
              key={space.city}
              className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition-all hover:border-[#1c1c1b] hover:shadow-lg"
            >
              <span className="inline-flex w-fit rounded-full bg-[#e50914]/10 px-2.5 py-1 text-[11px] font-bold text-[#e50914]">
                {space.tag}
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-[#1c1c1b]">{space.city}</h3>

              <div className="mt-3 space-y-2 text-xs text-neutral-600">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e50914]" />
                  <span>{space.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                  <span>{space.hours}</span>
                </p>
              </div>

              <ul className="mt-4 flex-1 space-y-1.5 border-t border-neutral-100 pt-4 text-xs text-neutral-700">
                {space.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#e50914]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onOpenApply(`Campus Tour — ${space.city}`)}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1c1c1b] py-2.5 text-xs font-bold text-[#1c1c1b] transition-colors hover:bg-[#1c1c1b] hover:text-white cursor-pointer"
              >
                Book a Campus Tour <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}

          <div className="flex flex-col rounded-2xl bg-[#1c1c1b] p-6 text-white">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white">
              <Globe2 className="h-3 w-3 text-[#e50914]" /> Nationwide &amp; Diaspora
            </span>
            <h3 className="mt-3 text-xl font-extrabold">Live Online Campus</h3>
            <p className="mt-3 flex-1 text-xs leading-relaxed text-neutral-300">
              Outside Lagos or Abuja? Join interactive live cohorts with Nigerian and international instructors, recorded sessions, and full career placement support.
            </p>
            <button
              onClick={() => onOpenApply("Live Online Cohort")}
              className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#e50914] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#c20710] cursor-pointer"
            >
              Join Online Cohort <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
