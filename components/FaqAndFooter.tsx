"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, CheckCircle2, MessageCircle, Mail, Phone } from "lucide-react";
import { COURSES, FAQS } from "@/data/site-data";
import { Logo } from "./Logo";

export function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section id="faq" className="border-t border-neutral-200 bg-[#f5f5f5] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e50914]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1c1c1b] sm:text-4xl">
              Got questions? We&apos;ve got answers
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-extrabold text-[#1c1c1b] sm:text-base cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#e50914] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-neutral-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-neutral-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="advisor" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl border border-neutral-200 shadow-xl lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-[#e50914] p-8 text-white sm:p-12 lg:col-span-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">
                  Free Career Consultation
                </span>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
                  Ready to build your future in tech?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                  Book a free 15-minute call with an admissions advisor. We&apos;ll help you choose the right bootcamp, explain installment options, and share the syllabus.
                </p>
              </div>

              <div className="mt-10 space-y-3 border-t border-white/20 pt-6 text-sm">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4" /> +234 (0) 700 000 0000
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4" /> admissions@precioustechacademy.ng
                </p>
                <p className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4" /> Lagos · Abuja · Live Online
                </p>
              </div>
            </div>

            <div className="bg-white p-8 sm:p-12 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <CheckCircle2 className="h-14 w-14 text-[#e50914]" />
                  <h3 className="mt-4 text-2xl font-extrabold text-[#1c1c1b]">
                    We&apos;ve received your request!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-neutral-600">
                    An admissions advisor from our Nigeria team will reach out within 24 hours with your syllabus and upcoming cohort dates.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-bold text-[#1c1c1b] hover:bg-neutral-50 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-neutral-700">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Chinedu Okafor"
                        className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition-colors focus:border-[#1c1c1b]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-neutral-700">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+234 800 000 0000"
                        className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition-colors focus:border-[#1c1c1b]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-neutral-700">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition-colors focus:border-[#1c1c1b]"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-neutral-700">
                        Interested Program
                      </label>
                      <select
                        defaultValue={COURSES[0].title}
                        className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#1c1c1b]"
                      >
                        {COURSES.map((c) => (
                          <option key={c.id} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-neutral-700">
                        Preferred Format
                      </label>
                      <select
                        defaultValue="Lagos — Yaba Hackerspace"
                        className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#1c1c1b]"
                      >
                        <option>Lagos — Yaba Hackerspace</option>
                        <option>Lagos — Ikeja Hackerspace</option>
                        <option>Abuja — Wuse 2 Hackerspace</option>
                        <option>Live Online</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-xl bg-[#1c1c1b] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#e50914] cursor-pointer"
                  >
                    Request Free Call &amp; Syllabus
                  </button>
                  <p className="text-center text-xs text-neutral-500">
                    No spam. Installment plans available in NGN for all bootcamps.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#1c1c1b] text-neutral-400">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <Logo dark />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
                Empowering Africa&apos;s next generation of tech builders with AI-native, project-based education online and across our physical hackerspaces.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Schools
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#courses" className="hover:text-white">AI &amp; Robotics</a></li>
                <li><a href="#courses" className="hover:text-white">Software Development</a></li>
                <li><a href="#courses" className="hover:text-white">Data &amp; Analytics</a></li>
                <li><a href="#courses" className="hover:text-white">Cybersecurity</a></li>
                <li><a href="#courses" className="hover:text-white">Cloud, DevOps &amp; IT</a></li>
                <li><a href="#courses" className="hover:text-white">Design &amp; Publishing</a></li>
                <li><a href="#courses" className="hover:text-white">Game, 3D &amp; Animation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Hackerspaces
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#hackerspaces" className="hover:text-white">Lagos — Yaba</a></li>
                <li><a href="#hackerspaces" className="hover:text-white">Lagos — Ikeja</a></li>
                <li><a href="#hackerspaces" className="hover:text-white">Abuja — Wuse 2</a></li>
                <li><a href="#hackerspaces" className="hover:text-white">Live Online</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Company
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#method" className="hover:text-white">Learning Method</a></li>
                <li><a href="#stories" className="hover:text-white">Alumni Stories</a></li>
                <li><a href="#business" className="hover:text-white">For Business</a></li>
                <li><a href="#faq" className="hover:text-white">FAQ</a></li>
                <li><a href="#advisor" className="hover:text-white">Contact Admissions</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row">
            <p>© {new Date().getFullYear()} Precious Tech Academy Nigeria. All rights reserved.</p>
            <p className="text-neutral-500">
              Built with Next.js &amp; Tailwind CSS · Lagos &amp; Abuja
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
