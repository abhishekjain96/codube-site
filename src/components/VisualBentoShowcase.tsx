"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Zap,
  Smartphone,
  Building2,
  Stethoscope,
  Cloud,
  Calendar,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { openBookingModal } from "./BookingModal";
import {
  GsapReveal,
  GsapParallax,
  GsapStaggerGroup,
  GsapCounter,
} from "./GsapAnimations";

const INDUSTRIES = [
  {
    id: "clinics",
    label: "Clinics & Healthcare",
    icon: Stethoscope,
    image: "/images/redesign/industry-clinic-visual.jpg",
    headline: "Automated Patient Booking & Live Queue",
    chips: ["24/7 WhatsApp Slots", "Live Token Queue", "Zero No-Shows"],
    bookingTrack: "Healthcare & Clinic Booking Suite",
  },
  {
    id: "realestate",
    label: "Real Estate & Luxury",
    icon: Building2,
    image: "/images/redesign/industry-realestate-visual.jpg",
    headline: "Interactive Property Tours & Instant Lead Capture",
    chips: ["Auto Brochure Dispatch", "Site Visit Booking", "Ad Funnel Ready"],
    bookingTrack: "Conversion-Engineered Next.js Website",
  },
  {
    id: "saas",
    label: "SaaS & Enterprise",
    icon: Cloud,
    image: "/images/redesign/service-saas-cloud.jpg",
    headline: "Multi-Tenant Cloud & Custom AI Pipelines",
    chips: ["Sub-100ms APIs", "Role-Based Portals", "100% Code Ownership"],
    bookingTrack: "Custom SaaS, ERP & CRM Architecture",
  },
];

export default function VisualBentoShowcase() {
  const [activeIndustry, setActiveIndustry] = useState(INDUSTRIES[0]);

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden" id="visual-showcase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Crisp Minimal Header */}
        <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 text-left">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
                BUILT FOR SPEED &amp; CONVERSION
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.12]">
              Visual Craft Meets{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Engineering Precision.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openBookingModal()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-slate-950 text-white hover:bg-emerald-600 transition-all shrink-0 cursor-pointer self-start md:self-auto"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Build</span>
          </button>
        </GsapReveal>

        {/* Top Visual Bento Row */}
        <GsapStaggerGroup className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Card 1: Sub-Second Speed (Dark Obsidian Visual Card) */}
          <div
            data-gsap-card
            className="lg:col-span-6 rounded-3xl bg-[#090D16] text-white border border-slate-800 overflow-hidden shadow-xl group flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
              <div className="text-left space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5" />
                  <span>CORE WEB VITALS</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Sub-Second Edge Speed
                </h3>
              </div>
              <div className="text-right shrink-0">
                <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono">
                  <GsapCounter end={0.2} decimals={1} suffix="s" />
                </div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">
                  AVG LOAD TIME
                </div>
              </div>
            </div>

            <GsapParallax speed={14} className="relative w-full aspect-[16/9] border-t border-slate-800/80">
              <Image
                src="/images/redesign/bento-speed-vitals.jpg"
                alt="Sub-second Next.js performance gauge"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 580px"
              />
            </GsapParallax>
          </div>

          {/* Card 2: Multi-Device Responsive Showcase */}
          <div
            data-gsap-card
            className="lg:col-span-6 rounded-3xl bg-slate-50 text-slate-900 border border-slate-200 overflow-hidden shadow-sm group flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
              <div className="text-left space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>RESPONSIVE ON EVERY SCREEN</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-950">
                  Mobile, Tablet &amp; Desktop Ready
                </h3>
              </div>
              <div className="text-right shrink-0">
                <div className="text-3xl sm:text-4xl font-black text-emerald-600 font-mono">
                  <GsapCounter end={100} suffix="%" />
                </div>
                <div className="text-[10px] font-mono text-slate-500 uppercase">
                  FLUID SCALING
                </div>
              </div>
            </div>

            <GsapParallax speed={14} className="relative w-full aspect-[16/9] border-t border-slate-200">
              <Image
                src="/images/redesign/bento-mobile-responsive.jpg"
                alt="Responsive dashboard across MacBook, iPad, and iPhone"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 580px"
              />
            </GsapParallax>
          </div>
        </GsapStaggerGroup>

        {/* Bottom Interactive Industry Visual Switcher */}
        <GsapReveal delay={0.1}>
          <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 overflow-hidden shadow-2xl p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="text-left">
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
                  INTERACTIVE INDUSTRY PREVIEW
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  Explore Visual Solutions By Industry
                </h3>
              </div>

              {/* Pill Switcher */}
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => {
                  const Icon = ind.icon;
                  const isActive = activeIndustry.id === ind.id;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => setActiveIndustry(ind)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                          : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{ind.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center pt-6">
              {/* Left Visual Display */}
              <div className="lg:col-span-7">
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIndustry.id}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeIndustry.image}
                        alt={activeIndustry.headline}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 720px"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Minimal Action Summary */}
              <div className="lg:col-span-5 space-y-5 text-left">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-mono font-bold text-emerald-300 uppercase">
                  {activeIndustry.label}
                </span>

                <h4 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {activeIndustry.headline}
                </h4>

                <div className="flex flex-wrap gap-2.5">
                  {activeIndustry.chips.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openBookingModal(activeIndustry.bookingTrack)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg transition-all cursor-pointer group"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book This Solution</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
