"use client";

import React from "react";
import {
  Star,
  ShieldCheck,
  Trophy,
  Activity,
  Zap,
  Calendar,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { openBookingModal } from "./BookingModal";
import { GsapReveal, GsapCounter } from "./GsapAnimations";

interface TestimonialsSectionProps {
  content?: any;
}

const DEFAULT_REVIEWS = [
  {
    id: "1",
    name: "ScanTaker (scantaker.com)",
    role: "Flagship In-House Platform • Engineered by Codube",
    metric: "70% Faster Bookings",
    project: "In-House Diagnostic Engine",
    liveUrl: "https://scantaker.com",
    text: "Engineered in-house by Codube: instant MRI & CT scan booking across 15+ diagnostic centers with automated WhatsApp slot alerts.",
    initials: "ST",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "2",
    name: "MedLearnings (medlearnings.com)",
    role: "Flagship In-House Platform • Engineered by Codube",
    metric: "5,000+ Doctors",
    project: "In-House Medical LMS",
    liveUrl: "https://medlearnings.com",
    text: "Built in-house by Codube to power live clinical webinars, diagnostic training modules, and automated CME certification for 5,000+ doctors.",
    initials: "ML",
    color: "from-teal-500 to-cyan-500",
  },
  {
    id: "3",
    name: "Pooja Agarwal",
    role: "Head of Growth • AutomateNow",
    metric: "80% Less Manual Work",
    project: "WhatsApp AI Bot",
    text: "Our WhatsApp AI receptionist eliminated 80% of manual sales overhead. Inquiries convert twice as fast.",
    initials: "PA",
    color: "from-emerald-400 to-green-500",
  },
  {
    id: "4",
    name: "Rohan Mehta",
    role: "Co-Founder • HealthTech Solutions",
    metric: "0.2s Load Speed",
    project: "Enterprise Portal",
    text: "Hackathon-caliber code quality. Zero legacy bloat, sub-second mobile speeds, and 100% on-time delivery.",
    initials: "RM",
    color: "from-indigo-500 to-emerald-500",
  },
  {
    id: "5",
    name: "Kunal Verma",
    role: "CTO • Pulse Diagnostic Labs",
    metric: "99.9% Uptime",
    project: "Custom ERP Suite",
    text: "Best engineering studio we have worked with in 5 years. Smooth animations and rock-solid architecture.",
    initials: "KV",
    color: "from-emerald-500 to-lime-500",
  },
  {
    id: "6",
    name: "Neha Kapoor",
    role: "Founder • Aura Dental Studio",
    metric: "3x Night Bookings",
    project: "Clinic AI System",
    text: "Patients book appointments at 11 PM on WhatsApp while we sleep. Our front desk wakes up to confirmed slots.",
    initials: "NK",
    color: "from-cyan-500 to-emerald-500",
  },
];

function ReviewCard({ review }: { review: (typeof DEFAULT_REVIEWS)[0] & { liveUrl?: string } }) {
  return (
    <div className="w-[310px] sm:w-[370px] shrink-0 rounded-2xl p-5 sm:p-6 bg-slate-900/90 border border-slate-800 hover:border-emerald-500/60 transition-all duration-300 shadow-lg flex flex-col justify-between gap-4 group">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          {review.liveUrl ? (
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider">
              In-House Flagship
            </span>
          ) : (
            <div className="flex items-center gap-1 text-emerald-400">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
          )}
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono font-bold text-emerald-300">
            {review.metric}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-3">
          {review.liveUrl ? review.text : <>&ldquo;{review.text}&rdquo;</>}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-full bg-gradient-to-br ${review.color} text-slate-950 font-black text-xs flex items-center justify-center shrink-0 shadow-sm`}
          >
            {review.initials}
          </div>
          <div className="min-w-0 text-left">
            <div className="text-xs sm:text-sm font-bold text-white truncate">
              {review.name}
            </div>
            <div className="text-[11px] text-slate-400 truncate">
              {review.role}
            </div>
          </div>
        </div>
        {review.liveUrl ? (
          <a
            href={review.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-mono font-bold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-0.5 shrink-0"
          >
            <span>Live</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        ) : (
          <span className="text-[10px] font-mono text-slate-500 shrink-0 hidden sm:inline">
            {review.project}
          </span>
        )}
      </div>
    </div>
  );
}

export default function TestimonialsSection({ content }: TestimonialsSectionProps) {
  const cmsTestimonials = Array.isArray(content?.testimonials)
    ? content.testimonials.map((t: any, idx: number) => ({
        id: t.id || String(idx + 1),
        name: t.name,
        role: `${t.role}${t.company ? ` • ${t.company}` : ""}`,
        metric: t.metric || t.project || "Verified Result",
        project: t.project || "Production",
        liveUrl: t.liveUrl,
        text: t.text,
        initials: (t.name || "C")
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((w: string) => w[0])
          .join("")
          .toUpperCase(),
        color: DEFAULT_REVIEWS[idx % DEFAULT_REVIEWS.length].color,
      }))
    : [];

  const baseList =
    cmsTestimonials.length >= 4
      ? [...cmsTestimonials, ...DEFAULT_REVIEWS.slice(cmsTestimonials.length)]
      : DEFAULT_REVIEWS;

  const rowOne = [...baseList, ...baseList];
  const rowTwo = [...[...baseList].reverse(), ...[...baseList].reverse()];

  return (
    <section
      className="relative py-20 md:py-28 bg-[#090D16] text-white overflow-hidden"
      id="proof"
    >
      {/* Ambient Obsidian Glows */}
      <div className="absolute top-0 left-1/4 w-[550px] h-[350px] bg-[radial-gradient(circle,rgba(16,185,129,0.14)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[550px] h-[350px] bg-[radial-gradient(circle,rgba(20,184,166,0.10)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center mb-12">
        <GsapReveal className="space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs font-mono font-bold text-emerald-300 tracking-widest uppercase">
              PRODUCTION PROOF • IN-HOUSE PLATFORMS &amp; CLIENT RESULTS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Trusted by Founders &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Healthcare Leaders.
            </span>
          </h2>
        </GsapReveal>

        {/* Compact Animated Proof Counters */}
        <GsapReveal delay={0.1} className="mt-8 grid grid-cols-3 gap-3 sm:gap-6 max-w-3xl mx-auto">
          <div className="rounded-2xl p-4 bg-white/[0.04] border border-white/10">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">
              <GsapCounter end={5000} suffix="+" />
            </div>
            <div className="text-[11px] sm:text-xs text-slate-300 font-medium mt-1">
              Doctors &amp; Users Live
            </div>
          </div>
          <div className="rounded-2xl p-4 bg-white/[0.04] border border-white/10">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">
              <GsapCounter end={99.9} decimals={1} suffix="%" />
            </div>
            <div className="text-[11px] sm:text-xs text-slate-300 font-medium mt-1">
              Production Uptime
            </div>
          </div>
          <div className="rounded-2xl p-4 bg-white/[0.04] border border-white/10">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">
              <GsapCounter end={7} suffix=" Days" />
            </div>
            <div className="text-[11px] sm:text-xs text-slate-300 font-medium mt-1">
              Turnkey Delivery
            </div>
          </div>
        </GsapReveal>
      </div>

      {/* DUAL INFINITE LOOPING TESTIMONIAL TRACKS */}
      <div className="relative space-y-5 group/marquee">
        {/* Left & Right Edge Fades */}
        <div className="hidden sm:block absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-[#090D16] to-transparent z-20 pointer-events-none" />
        <div className="hidden sm:block absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-[#090D16] to-transparent z-20 pointer-events-none" />

        {/* Row 1: Infinite Left */}
        <div className="flex overflow-hidden select-none">
          <div className="flex gap-5 animate-marquee-left group-hover/marquee:[animation-play-state:paused] will-change-transform pr-5">
            {rowOne.map((review, idx) => (
              <ReviewCard key={`r1-${review.id}-${idx}`} review={review} />
            ))}
          </div>
        </div>

        {/* Row 2: Infinite Right */}
        <div className="flex overflow-hidden select-none">
          <div className="flex gap-5 animate-marquee-right group-hover/marquee:[animation-play-state:paused] will-change-transform pr-5">
            {rowTwo.map((review, idx) => (
              <ReviewCard key={`r2-${review.id}-${idx}`} review={review} />
            ))}
          </div>
        </div>
      </div>

      {/* Compact Authority Strip + Booking CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-14">
        <GsapReveal className="p-5 sm:p-6 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4 text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-xs text-slate-200 font-semibold">
            <span className="inline-flex items-center gap-2">
              <Trophy className="w-4 h-4 text-emerald-400" />
              1st Rank Hackathon Winner
            </span>
            <span className="inline-flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              Creator of ScanTaker &amp; MedLearnings
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              100% GitHub IP Ownership
            </span>
            <span className="inline-flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              Zero Monthly Retainer Lock-In
            </span>
          </div>

          <button
            type="button"
            onClick={() => openBookingModal()}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all shrink-0 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Your Consultation</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </GsapReveal>
      </div>
    </section>
  );
}
