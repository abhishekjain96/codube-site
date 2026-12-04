"use client";

import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Bot,
  Rocket,
  Layers,
  ShieldCheck,
  MessageCircle,
  Calendar,
  Clock,
} from "lucide-react";
import { openBookingModal } from "./BookingModal";
import { GsapReveal, GsapStaggerGroup } from "./GsapAnimations";

export default function ServiceBookingSection() {
  const tracks = [
    {
      id: "ai-agent",
      name: "WhatsApp AI Receptionist",
      turnaround: "3-Day Sprint",
      scopeLabel: "Automation Add-On",
      badge: "EXISTING WEBSITES",
      description: "Stop losing after-hours inquiries with instant 2-second AI replies.",
      popular: false,
      icon: Bot,
      features: [
        "Official Meta Cloud API",
        "24/7 Slot Booking Bot",
        "Google Sheets & CRM Sync",
        "100% Ownership & Training",
      ],
      ctaText: "Book AI Sprint",
      bookingService: "24/7 WhatsApp AI Receptionist & Automation",
      whatsappText:
        "Hi Abhishek, I want to book the 24/7 WhatsApp AI Receptionist Sprint for my business.",
    },
    {
      id: "growth-system",
      name: "Complete Growth System",
      turnaround: "7-Day Launch",
      scopeLabel: "Web Platform + AI Bot",
      badge: "MOST BOOKED",
      description: "Sub-second Next.js website + 24/7 AI receptionist built to convert.",
      popular: true,
      icon: Rocket,
      features: [
        "Sub-Second Next.js Website",
        "24/7 WhatsApp AI Included",
        "Local SEO & Schema Setup",
        "100% GitHub Code Ownership",
      ],
      ctaText: "Book Growth System",
      bookingService: "Complete Business Growth System (Web + AI)",
      whatsappText:
        "Hi Abhishek, I want to book the Complete Digital Growth System (Website + WhatsApp AI Bot).",
    },
    {
      id: "enterprise-saas",
      name: "Custom SaaS & Clinic Suite",
      turnaround: "2–4 Week Build",
      scopeLabel: "Enterprise Architecture",
      badge: "MULTI-BRANCH & SAAS",
      description: "Custom multi-branch portals, ERPs, or SaaS platforms at scale.",
      popular: false,
      icon: Layers,
      features: [
        "ScanTaker-Grade Web / Mobile",
        "Multi-Branch Role Portals",
        "Payment & Cloud Infra",
        "Dedicated Architect + NDA",
      ],
      ctaText: "Book Strategy Call",
      bookingService: "Custom SaaS, ERP & CRM Architecture",
      whatsappText:
        "Hi Abhishek, I would like to book an Architecture Call for a Custom SaaS / Multi-Branch System.",
    },
  ];

  return (
    <section
      className="relative py-20 md:py-28 bg-gradient-to-b from-white via-slate-50/70 to-white overflow-hidden"
      id="book-service"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Crisp Header */}
        <GsapReveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
              BOOK YOUR ENGINEERING TRACK
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
            Pick Your Track.{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Book Your Launch Slot.
            </span>
          </h2>
        </GsapReveal>

        {/* 3-Column Visual Booking Cards */}
        <GsapStaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <div
                key={track.id}
                data-gsap-card
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 text-left ${
                  track.popular
                    ? "bg-slate-950 text-white border-2 border-emerald-500 shadow-[0_24px_60px_-15px_rgba(16,185,129,0.3)] lg:-mt-2 lg:mb-2"
                    : "bg-white text-slate-900 border border-slate-200/90 shadow-[0_4px_25px_rgba(15,23,42,0.04)] hover:border-emerald-500/45 hover:shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`text-[10px] font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-full ${
                        track.popular
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {track.badge}
                    </span>

                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        track.popular
                          ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                          : "bg-emerald-50 border-emerald-200 text-emerald-600"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3
                    className={`text-xl sm:text-2xl font-black tracking-tight mb-2 ${
                      track.popular ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {track.name}
                  </h3>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed mb-5 ${
                      track.popular ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {track.description}
                  </p>

                  <div
                    className={`pb-5 mb-5 border-b flex items-center justify-between ${
                      track.popular ? "border-slate-800" : "border-slate-100"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Clock
                        className={`w-4 h-4 ${
                          track.popular ? "text-emerald-400" : "text-emerald-600"
                        }`}
                      />
                      <span
                        className={`text-xl font-black ${
                          track.popular ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {track.turnaround}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase ${
                        track.popular ? "text-emerald-400" : "text-emerald-700"
                      }`}
                    >
                      {track.scopeLabel}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-7">
                    {track.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            track.popular ? "text-emerald-400" : "text-emerald-600"
                          }`}
                        />
                        <span className={track.popular ? "text-slate-200" : "text-slate-700"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openBookingModal(track.bookingService)}
                    className={`w-full py-3.5 px-6 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer group ${
                      track.popular
                        ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-[0_4px_20px_rgba(16,185,129,0.35)]"
                        : "bg-slate-950 text-white hover:bg-emerald-600 shadow-sm"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{track.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <a
                    href={`https://wa.me/919672660338?text=${encodeURIComponent(track.whatsappText)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all ${
                      track.popular
                        ? "border-slate-800 text-slate-300 hover:bg-slate-900 hover:text-white"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>WhatsApp Consultation</span>
                  </a>
                </div>
              </div>
            );
          })}
        </GsapStaggerGroup>

        {/* Bottom Guarantee */}
        <GsapReveal delay={0.1} className="mt-10 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-950">
                100% GitHub Source Code Ownership &amp; Mutual NDA
              </div>
              <div className="text-xs text-slate-500">
                Zero monthly agency retainers • Direct founder-level delivery.
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-slate-950 text-white hover:bg-emerald-600 transition-all shrink-0"
          >
            <span>Open Booking Scheduler</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </GsapReveal>
      </div>
    </section>
  );
}
