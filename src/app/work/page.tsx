import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import FeaturedProjects from "@/components/FeaturedProjects";
import ServiceBookingSection from "@/components/ServiceBookingSection";
import CtaBanner from "@/components/CtaBanner";
import { getSiteContent } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Our Work & Case Studies — Codube Portfolio",
  description:
    "Explore our featured production platforms including ScanTaker (diagnostic booking platform) and MedLearnings (medical education LMS). Real products engineered for scale.",
  alternates: {
    canonical: "https://www.codube.com/work",
  },
};

export default function WorkPage() {
  const content = getSiteContent();

  return (
    <div className="pt-28 pb-0 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-emerald-700 tracking-wide uppercase">
              PORTFOLIO &amp; CASE STUDIES
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
            Proven In Production.{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Scalable by Design.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Live platforms powering thousands of patient bookings, clinical courses, and automated WhatsApp workflows.
          </p>
        </div>

        {/* Multi-Device Portfolio Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 p-2 sm:p-3 shadow-lg">
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-white">
            <Image
              src="/images/redesign/bento-mobile-responsive.jpg"
              alt="Codube Responsive Product Engineering Showcase"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </div>
        </div>
      </div>

      <FeaturedProjects content={content} />
      <ServiceBookingSection />
      <CtaBanner content={content} />
    </div>
  );
}
