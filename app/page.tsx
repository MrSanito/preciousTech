"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PartnersAndStats } from "@/components/PartnersAndStats";
import { CoursesSection } from "@/components/CoursesSection";
import { MethodSection } from "@/components/MethodSection";
import { HackerspacesSection } from "@/components/HackerspacesSection";
import { TestimonialsAndSteps } from "@/components/TestimonialsAndSteps";
import { FaqAndFooter } from "@/components/FaqAndFooter";
import { ApplyModal } from "@/components/ApplyModal";

export default function HomePage() {
  const [applyOpen, setApplyOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | undefined>(undefined);

  function openApply(courseName?: string) {
    setSelectedCourse(courseName);
    setApplyOpen(true);
  }

  return (
    <div className="min-h-screen bg-white text-[#1c1c1b]">
      <Navbar onOpenApply={openApply} />
      <main>
        <HeroSection onOpenApply={openApply} />
        <PartnersAndStats />
        <CoursesSection onOpenApply={openApply} />
        <MethodSection />
        <HackerspacesSection onOpenApply={openApply} />
        <TestimonialsAndSteps onOpenApply={openApply} />
        <FaqAndFooter />
      </main>

      <ApplyModal
        isOpen={applyOpen}
        defaultCourse={selectedCourse}
        onClose={() => setApplyOpen(false)}
      />

      <button
        onClick={() => openApply()}
        aria-label="Talk to Admissions"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#e50914] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-[#e50914]/30 transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Ask an Advisor</span>
      </button>
    </div>
  );
}
