import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import WhyChooseUs from "@/components/WhyChooseUs";
import FounderSection from "@/components/FounderSection";
import TechStackGrid from "@/components/TechStackGrid";
import CtaBanner from "@/components/CtaBanner";
import { getSiteContent } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Why Choose CODUBE — The Engineering Standard",
  description:
    "Discover why ambitious businesses partner with CODUBE. 1st Rank Hackathon Caliber, Next.js 14 Edge Architecture, 100% Code Ownership, and 7-Day Turnkey Launches.",
  alternates: {
    canonical: "https://www.codube.com/why-us",
  },
};

export default function WhyUsPage() {
  const content = getSiteContent();

  return (
    <div className="pt-28 bg-white min-h-screen text-slate-900 overflow-x-clip relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-10">
        <div className="max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
              THE CODUBE STANDARD
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
            Engineered for Businesses That{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Demand Results.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Sub-second speed, championship-level code, and 100% full IP ownership without agency lock-in.
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-[#090D16] p-2 sm:p-3 shadow-xl">
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-[#090D16]">
            <Image
              src="/images/redesign/bento-speed-vitals.jpg"
              alt="Codube Sub-Second Performance & Core Web Vitals Standard"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </div>
        </div>
      </div>

      <WhyChooseUs content={content} />
      <FounderSection content={content} />
      <TechStackGrid content={content} />
      <CtaBanner content={content} />
    </div>
  );
}
