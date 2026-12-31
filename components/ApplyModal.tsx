"use client";

import { useState, type FormEvent } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { COURSES } from "@/data/site-data";

interface ApplyModalProps {
  isOpen: boolean;
  defaultCourse?: string;
  onClose: () => void;
}

export function ApplyModal({ isOpen, defaultCourse, onClose }: ApplyModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    setSubmitted(false);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          aria-label="Close application modal"
          className="absolute right-4 top-4 rounded-lg border border-neutral-200 p-2 text-neutral-600 hover:bg-neutral-100 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#e50914]" />
            <h3 className="mt-4 text-2xl font-extrabold text-[#1c1c1b]">
              Application Started!
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              Thanks for applying to Precious Tech Academy. An advisor will contact you shortly to finalize your cohort start date and tuition plan.
            </p>
            <button
              onClick={handleClose}
              className="mt-6 rounded-xl bg-[#1c1c1b] px-6 py-3 text-sm font-bold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="inline-flex rounded bg-[#e50914]/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e50914]">
              Next Cohort Enrollment
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#1c1c1b]">
              Start your application
            </h3>
            <p className="mt-1 text-sm text-neutral-600">
              Reserve your spot in less than 60 seconds.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-neutral-700">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1c1c1b]"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-neutral-700">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1c1c1b]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-neutral-700">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+234..."
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1c1c1b]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-neutral-700">
                  Program / Track
                </label>
                <select
                  defaultValue={defaultCourse || COURSES[0].title}
                  className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#1c1c1b]"
                >
                  {defaultCourse &&
                    !COURSES.some((c) => c.title === defaultCourse) && (
                      <option value={defaultCourse}>{defaultCourse}</option>
                    )}
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-[#e50914] py-3 text-sm font-bold text-white transition-colors hover:bg-[#c20710] cursor-pointer"
              >
                Submit Application
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
