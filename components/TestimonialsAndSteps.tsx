"use client";

import { Star, ArrowRight, Building } from "lucide-react";
import { TESTIMONIALS } from "@/data/site-data";

interface TestimonialsAndStepsProps {
  onOpenApply: (courseName?: string) => void;
}

const STEPS = [
  {
    num: "01",
    title: "Choose your track & talk to an advisor",
    desc: "Pick the bootcamp that matches your career goal and speak 1-on-1 with our admissions team on schedule and tuition plans.",
  },
  {
    num: "02",
    title: "Learn live & build real projects",
    desc: "Attend weekly instructor-led sessions, complete coding/design checkpoints, and build portfolio projects with mentor reviews.",
  },
  {
    num: "03",
    title: "Get certified & launch your career",
    desc: "Graduate with a verified certificate, polished portfolio, mock interview prep, and access to our hiring partner network.",
  },
];

export function TestimonialsAndSteps({ onOpenApply }: TestimonialsAndStepsProps) {
  return (
    <>
      <section id="stories" className="border-y border-neutral-200 bg-[#f5f5f5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e50914]">
                Alumni Success Stories
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1c1c1b] sm:text-4xl">
                Real career transitions across Nigeria
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold text-[#1c1c1b]">
              <Star className="h-4 w-4 fill-[#e50914] text-[#e50914]" />
              4.5/5 Average Verified Review
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center gap-0.5 text-[#e50914]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-neutral-700">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-5 border-t border-neutral-100 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1c1c1b] text-xs font-extrabold text-white">
                      {item.initials}
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#1c1c1b]">{item.name}</p>
                      <p className="text-[11px] font-medium text-neutral-500">{item.location}</p>
                    </div>
                  </div>
                  <div className="mt-3 rounded-lg bg-neutral-50 px-3 py-2 text-[11px] font-semibold text-neutral-600">
                    {item.before} <span className="text-[#e50914]">→</span>{" "}
                    <strong className="text-[#1c1c1b]">{item.after}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e50914]">
              How It Works
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1c1c1b] sm:text-4xl">
              From curious beginner to job-ready in 3 steps
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="relative rounded-2xl border border-neutral-200 bg-white p-7"
              >
                <span className="font-mono text-4xl font-extrabold text-[#e50914]/20">
                  {step.num}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-[#1c1c1b]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="business" className="bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#1c1c1b] px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#e50914]/25 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  <Building className="h-3.5 w-3.5 text-[#e50914]" />
                  Precious Tech Academy For Business
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Upskill your team for the AI &amp; digital era
                </h2>
                <p className="mt-3 text-base text-neutral-300">
                  Custom corporate training in Generative AI, Data Analytics, Cybersecurity, and Software Engineering for Nigerian enterprises and fast-growing startups.
                </p>
              </div>
              <button
                onClick={() => onOpenApply("Corporate Team Training")}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#e50914] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#c20710] cursor-pointer"
              >
                Request Corporate Proposal <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
