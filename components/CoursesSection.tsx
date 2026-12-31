"use client";

import { useState } from "react";
import {
  Clock,
  MapPin,
  ArrowUpRight,
  Award,
  X,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import {
  COURSES,
  SCHOOL_CATEGORIES,
  type CourseItem,
  type SchoolCategory,
} from "@/data/site-data";

interface CoursesSectionProps {
  onOpenApply: (courseName?: string) => void;
}

export function CoursesSection({ onOpenApply }: CoursesSectionProps) {
  const [activeSchool, setActiveSchool] = useState<SchoolCategory>("All");
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const filteredCourses =
    activeSchool === "All"
      ? COURSES
      : COURSES.filter((course) => course.school === activeSchool);

  return (
    <section id="courses" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e50914]">
              Our Schools &amp; Bootcamps
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0a0a0a] sm:text-4xl">
              Programs built for the jobs hiring today
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Every track combines live instructor sessions, real-world portfolio projects, and industry certification prep.
            </p>
          </div>

          <p className="text-sm font-semibold text-neutral-500">
            Showing <span className="text-[#0a0a0a]">{filteredCourses.length}</span> program
            {filteredCourses.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {SCHOOL_CATEGORIES.map((category) => {
            const active = activeSchool === category;
            return (
              <button
                key={category}
                onClick={() => setActiveSchool(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0a0a0a] text-white shadow-sm"
                    : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-400 hover:text-[#0a0a0a]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <article
              key={course.id}
              className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#0a0a0a] hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className="inline-flex rounded-md px-2.5 py-1 text-xs font-bold text-white"
                  style={{ backgroundColor: course.accent }}
                >
                  {course.school}
                </span>
                {course.badge && (
                  <span className="rounded-full bg-[#e50914]/10 px-2.5 py-1 text-[11px] font-bold text-[#e50914]">
                    {course.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#0a0a0a] group-hover:text-[#e50914] transition-colors">
                {course.title}
              </h3>

              {course.certPrep && (
                <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600">
                  <Award className="h-3.5 w-3.5 text-[#e50914]" />
                  <span>{course.certPrep}</span>
                </div>
              )}

              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">
                {course.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {course.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-neutral-100 px-2 py-1 text-[11px] font-semibold text-neutral-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs font-medium text-neutral-600">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-neutral-400" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                  {course.format}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="flex-1 rounded-lg border border-neutral-300 py-2.5 text-sm font-bold text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-neutral-50 cursor-pointer"
                >
                  View Syllabus
                </button>
                <button
                  onClick={() => onOpenApply(course.title)}
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#e50914] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#c20710] cursor-pointer"
                >
                  Apply <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCourse(null)}
              aria-label="Close syllabus modal"
              className="absolute right-4 top-4 rounded-lg border border-neutral-200 p-2 text-neutral-600 hover:bg-neutral-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className="inline-flex rounded-md px-2.5 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: selectedCourse.accent }}
            >
              {selectedCourse.school}
            </span>

            <h3 className="mt-3 text-2xl font-extrabold text-[#0a0a0a]">
              {selectedCourse.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {selectedCourse.description}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center">
              <div>
                <p className="text-[11px] font-semibold uppercase text-neutral-500">Duration</p>
                <p className="mt-0.5 text-sm font-bold text-[#0a0a0a]">{selectedCourse.duration}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-neutral-500">Level</p>
                <p className="mt-0.5 text-sm font-bold text-[#0a0a0a]">{selectedCourse.level}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-neutral-500">Tuition</p>
                <p className="mt-0.5 text-sm font-bold text-[#e50914]">{selectedCourse.tuitionNgn}</p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#0a0a0a]">
                <BookOpen className="h-4 w-4 text-[#e50914]" />
                What You&apos;ll Build &amp; Learn
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedCourse.syllabus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e50914]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedCourse.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-800"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => {
                  const title = selectedCourse.title;
                  setSelectedCourse(null);
                  onOpenApply(title);
                }}
                className="flex-1 rounded-xl bg-[#e50914] py-3 text-sm font-bold text-white hover:bg-[#c20710] cursor-pointer"
              >
                Apply for This Cohort
              </button>
              <button
                onClick={() => setSelectedCourse(null)}
                className="rounded-xl border border-neutral-300 px-6 py-3 text-sm font-semibold text-[#0a0a0a] hover:bg-neutral-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
