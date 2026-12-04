"use client";

import React from "react";
import Image from "next/image";
import {
  Lightbulb,
  Layout,
  Code2,
  CheckCircle,
  Rocket,
  TrendingUp,
  ArrowRight,
  Calendar,
} from "lucide-react";
import { openBookingModal } from "./BookingModal";
import { GsapReveal, GsapParallax, GsapStaggerGroup } from "./GsapAnimations";

interface ProcessFlowProps {
  content?: any;
  showHeroGraphic?: boolean;
}

const steps = [
  {
    number: "01",
    title: "Discovery & Blueprint",
    tagline: "Day 1",
    description: "Scope workflows and lock the 7-day execution roadmap.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Visual Prototype",
    tagline: "Day 2",
    description: "Interactive UI/UX flows engineered for mobile conversion.",
    icon: Layout,
  },
  {
    number: "03",
    title: "Full-Stack Build",
    tagline: "Days 3–5",
    description: "Next.js 14, TypeScript, database & WhatsApp AI integration.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Speed & Security QA",
    tagline: "Day 6",
    description: "Cross-device testing and 99+ Core Web Vitals optimization.",
    icon: CheckCircle,
  },
  {
    number: "05",
    title: "Turnkey Edge Launch",
    tagline: "Day 7",
    description: "Zero-downtime deployment, SSL, CDN & live Cloud API.",
    icon: Rocket,
  },
  {
    number: "06",
    title: "IP Handover & Scale",
    tagline: "Ongoing",
    description: "100% GitHub repo transfer, training & growth support.",
    icon: TrendingUp,
  },
];

export default function ProcessFlow({
  content,
  showHeroGraphic = false,
}: ProcessFlowProps) {
  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden bg-white"
      id="process"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
                7-DAY SPRINT PIPELINE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.12]">
              From Concept to Launch in{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                7 Days.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openBookingModal()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-slate-950 text-white hover:bg-emerald-600 transition-all shrink-0 cursor-pointer self-start md:self-auto"
          >
            <Calendar className="w-4 h-4" />
            <span>Start Day 1 Today</span>
          </button>
        </GsapReveal>

        {/* GSAP Parallax Sprint Visual */}
        <GsapReveal delay={0.08} className="mb-12">
          <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-50 p-2 sm:p-3 shadow-sm">
            <GsapParallax
              speed={16}
              className={`relative w-full ${
                showHeroGraphic ? "aspect-[16/9]" : "aspect-[16/9] md:aspect-[21/9]"
              } rounded-2xl bg-white`}
            >
              <Image
                src="/images/redesign/process-sprint-visual.jpg"
                alt="Codube 7-Day Engineering Sprint Pipeline from Architecture to Cloud Launch"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
            </GsapParallax>
          </div>
        </GsapReveal>

        {/* 6 Crisp Step Cards */}
        <GsapStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.number}
                data-gsap-card
                className="group relative rounded-3xl p-6 bg-white border border-slate-200/90 hover:border-emerald-500/45 shadow-[0_4px_25px_rgba(15,23,42,0.03)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-mono font-black text-slate-300 group-hover:text-emerald-600 transition-colors">
                      {st.number}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[10px] font-bold">
                        {st.tagline}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-slate-950 tracking-tight group-hover:text-emerald-600 transition-colors">
                    {st.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {st.description}
                  </p>
                </div>
              </div>
            );
          })}
        </GsapStaggerGroup>

        {/* Bottom CTA Strip */}
        <GsapReveal className="rounded-3xl p-6 sm:p-8 bg-slate-950 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-black text-white">
              Ready to kick off Phase 01 this week?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300">
              Reserve your discovery slot and get a complete launch blueprint in 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-sm transition-all shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your 7-Day Sprint</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </GsapReveal>
      </div>
    </section>
  );
}
