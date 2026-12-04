"use client";

import React from "react";
import {
  ShieldCheck,
  GitBranch,
  Eye,
  Clock,
  Award,
  Zap,
  Lock,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { GsapReveal, GsapStaggerGroup, GsapCounter } from "./GsapAnimations";
import { openBookingModal } from "./BookingModal";

const GUARANTEES = [
  {
    icon: Eye,
    badge: "TRANSPARENCY FIRST",
    title: "Live Staging Link Every 48 Hours",
    desc: "Never wait weeks in the dark. Watch your real website and AI flows go live on a private staging URL every 48 hours.",
  },
  {
    icon: GitBranch,
    badge: "ZERO VENDOR LOCK-IN",
    title: "Day-1 GitHub Repository Ownership",
    desc: "We push directly to your GitHub organization. 100% of source code, cloud configs, and database schemas belong to you.",
  },
  {
    icon: Zap,
    badge: "SPEED-TO-LEAD SLA",
    title: "2-Second Automated Lead Capture",
    desc: "78% of customers buy from whoever replies first. Our WhatsApp AI responds 24/7 in under 2 seconds and books slots.",
  },
  {
    icon: ShieldCheck,
    badge: "RISK-FREE LAUNCH",
    title: "30-Day Warranty & Staff Training",
    desc: "Every delivery includes hands-on video training for your team plus 30 days of complimentary post-launch engineering care.",
  },
  {
    icon: Award,
    badge: "DIRECT ARCHITECT ACCESS",
    title: "1st Rank Hackathon Leadership",
    desc: "Zero account-manager telephone game. Talk directly with Lead Architect Abhishek Jain on WhatsApp throughout the sprint.",
  },
  {
    icon: Lock,
    badge: "ENTERPRISE PRIVACY",
    title: "Mutual NDA & Private AI Pipelines",
    desc: "Strict data isolation and mutual NDA before kickoff. Your customer records and business SOPs never train public models.",
  },
];

export default function TrustGuaranteesSection() {
  return (
    <section className="relative py-20 md:py-24 bg-slate-50 border-y border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GsapReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 text-left">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
                WHAT NO OTHER AGENCY GUARANTEES
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.12]">
              Built to Earn Your Trust{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Before Day One.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4 bg-white px-5 py-3.5 rounded-2xl border border-slate-200 shadow-2xs shrink-0 self-start lg:self-auto">
            <div className="text-left">
              <div className="text-2xl font-black text-emerald-600 font-mono">
                <GsapCounter end={78} suffix="%" />
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                Buyers choose first responder
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="text-left">
              <div className="text-2xl font-black text-slate-950 font-mono">
                <GsapCounter end={2} suffix="s" />
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                Codube AI response time
              </div>
            </div>
          </div>
        </GsapReveal>

        <GsapStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {GUARANTEES.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.title}
                data-gsap-card
                className="group relative rounded-3xl p-6 sm:p-7 bg-white border border-slate-200/90 hover:border-emerald-500/60 hover:-translate-y-1.5 transition-all duration-300 shadow-2xs hover:shadow-[0_20px_50px_-12px_rgba(16,185,129,0.18)] text-left overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    {g.badge}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-950 mb-2 group-hover:text-emerald-700 transition-colors">
                  {g.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {g.desc}
                </p>
              </div>
            );
          })}
        </GsapStaggerGroup>

        <GsapReveal className="rounded-3xl p-6 sm:p-8 bg-slate-950 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-black text-white">
                Lock Your 48-Hour Staging Kickoff
              </div>
              <div className="text-xs sm:text-sm text-slate-300">
                Book a 15-min call — receive a custom architecture blueprint &amp; live demo within 2 hours.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shrink-0 cursor-pointer group"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Free Strategy Call</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </GsapReveal>
      </div>
    </section>
  );
}
