"use client";

import React from "react";
import {
  Trophy,
  ShieldCheck,
  TrendingUp,
  Cpu,
  ArrowRight,
  Calendar,
} from "lucide-react";
import { openBookingModal } from "./BookingModal";
import { GsapReveal, GsapStaggerGroup } from "./GsapAnimations";
import ComparisonVisualShowcase from "./ComparisonVisualShowcase";

interface WhyChooseUsProps {
  content?: any;
}

export default function WhyChooseUs({ content }: WhyChooseUsProps) {
  const standards = [
    {
      icon: Trophy,
      title: "Championship Rigor",
      tag: "1st Rank Winner",
      desc: "National coding hackathon speed with zero-defect engineering precision.",
    },
    {
      icon: Cpu,
      title: "Zero Legacy Bloat",
      tag: "Modern Stack",
      desc: "Next.js TypeScript, clean APIs, and serverless edge resilience.",
    },
    {
      icon: TrendingUp,
      title: "Conversion First",
      tag: "Business Impact",
      desc: "Built to automate bookings and convert visitors into paying clients.",
    },
    {
      icon: ShieldCheck,
      title: "100% IP Ownership",
      tag: "Full Transparency",
      desc: "Day-1 GitHub repo transfer and direct founder accountability.",
    },
  ];

  return (
    <section
      className="relative py-16 md:py-24 overflow-hidden bg-slate-50 border-y border-slate-200"
      id="why-us"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        {/* Header */}
        <GsapReveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
              THE CODUBE ADVANTAGE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
            Why Visionary Founders{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Partner With Us.
            </span>
          </h2>

          <p className="text-xs sm:text-base text-slate-600 max-w-xl mx-auto">
            Visual proof of how we ship 10x faster with zero lock-in and instant 24/7 AI automation.
          </p>
        </GsapReveal>

        {/* Visual Split Gradient Comparison Cards */}
        <div className="mb-16">
          <ComparisonVisualShowcase />
        </div>

        {/* 4 Engineering Standards */}
        <GsapStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {standards.map((st, i) => {
            const Icon = st.icon;
            return (
              <div
                key={i}
                data-gsap-card
                className="group relative rounded-2xl p-6 bg-white border border-slate-200 hover:border-emerald-500/45 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-700 font-bold">
                  {st.tag}
                </div>
                <h3 className="text-base font-bold text-slate-950">{st.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            );
          })}
        </GsapStaggerGroup>

        {/* Bottom CTA */}
        <GsapReveal className="rounded-2xl p-6 sm:p-8 bg-slate-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-white">
              Ready to build with championship precision?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300">
              Get an architectural blueprint and live staging roadmap in 48 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shrink-0 cursor-pointer shadow-sm"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Strategy Call</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </GsapReveal>
      </div>
    </section>
  );
}
