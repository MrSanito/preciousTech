"use client";

import { useState } from "react";
import {
  Code2,
  Users,
  Laptop,
  Briefcase,
  CheckCircle2,
  Wifi,
  Building2,
} from "lucide-react";

const PILLARS = [
  {
    icon: Code2,
    title: "100% Project-Based",
    description:
      "Stop memorizing slides. Build 5+ portfolio-ready apps, dashboards, and AI workflows reviewed weekly by engineers.",
  },
  {
    icon: Users,
    title: "Live Expert Mentorship",
    description:
      "Learn directly from senior practitioners with weekly 1-on-1 check-ins, live debugging, and personalized code reviews.",
  },
  {
    icon: Laptop,
    title: "Hybrid Hackerspaces",
    description:
      "Study from home via live online classes or walk into our Lagos & Abuja hackerspaces with power and high-speed fiber.",
  },
  {
    icon: Briefcase,
    title: "Career & Job Prep",
    description:
      "ATS CV reviews, GitHub & portfolio coaching, mock technical interviews, and direct introductions to hiring partners.",
  },
];

const MODE_DETAILS = {
  hackerspace: {
    label: "In-Person Hackerspace",
    headline: "Learn shoulder-to-shoulder with ambitious builders.",
    points: [
      "Full access to Yaba, Ikeja, and Wuse 2 hubs (Mon–Sat)",
      "Uninterrupted power backup & dedicated fiber internet",
      "On-site mentors ready to unblock your code daily",
      "Community demo days, hackathons & networking nights",
    ],
    schedule: "2–3 live sessions / week + open lab hours",
  },
  online: {
    label: "Live Online Cohort",
    headline: "World-class live instruction from anywhere in Nigeria.",
    points: [
      "Interactive live classes with instructors on Zoom/Meet",
      "Recorded replays and structured weekly checkpoints",
      "Dedicated Discord/Slack peer pods & TA support",
      "Same certificate, projects, and career coaching as in-person",
    ],
    schedule: "Evenings or weekends · Built for working learners",
  },
};

export function MethodSection() {
  const [mode, setMode] = useState<"hackerspace" | "online">("hackerspace");
  const current = MODE_DETAILS[mode];

  return (
    <section id="method" className="border-y border-neutral-200 bg-[#f5f5f5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e50914]">
            The Hackerspace Method
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1c1c1b] sm:text-4xl">
            Why 50,000+ learners chose Precious Tech Academy
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Designed around active building, constant feedback, and real employer expectations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-lg"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e50914]/10 text-[#e50914]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#1c1c1b]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid items-center gap-10 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#1c1c1b]">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
                alt="Precious Tech Academy collaborative learning session"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#1c1c1b]/85 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-[#e50914]" />
                {mode === "hackerspace" ? "Lagos & Abuja Campus" : "Live Remote Classroom"}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex rounded-xl border border-neutral-200 bg-neutral-100 p-1">
              <button
                onClick={() => setMode("hackerspace")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                  mode === "hackerspace"
                    ? "bg-[#1c1c1b] text-white shadow-xs"
                    : "text-neutral-600 hover:text-[#1c1c1b]"
                }`}
              >
                <Building2 className="h-4 w-4" />
                Hackerspace
              </button>
              <button
                onClick={() => setMode("online")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                  mode === "online"
                    ? "bg-[#1c1c1b] text-white shadow-xs"
                    : "text-neutral-600 hover:text-[#1c1c1b]"
                }`}
              >
                <Wifi className="h-4 w-4" />
                Live Online
              </button>
            </div>

            <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-[#1c1c1b] sm:text-3xl">
              {current.headline}
            </h3>

            <ul className="mt-5 space-y-3">
              {current.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e50914]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-xs font-semibold text-neutral-700">
              <span className="text-[#e50914]">Schedule:</span> {current.schedule}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
