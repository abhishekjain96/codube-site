"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Monitor,
  Layers,
  Sparkles,
  MessageCircle,
  Cloud,
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import { openBookingModal } from "./BookingModal";
import { GsapReveal, GsapStaggerGroup } from "./GsapAnimations";

interface ServicesSectionProps {
  content?: any;
  showAll?: boolean;
}

export default function ServicesSection({
  content,
  showAll = false,
}: ServicesSectionProps) {
  const servicesList = [
    {
      id: "web-dev",
      title: "High-Speed Web Platforms",
      icon: Monitor,
      category: "NEXT.JS 14 EDGE",
      tagline: "Sub-second websites built to turn visitors into booked clients.",
      image: "/images/redesign/service-web-platform.jpg",
      features: ["0.2s Core Web Vitals", "Sticky Booking Funnels", "7-Day Turnkey Launch"],
      href: "/services/web-development",
      bookingTrack: "Conversion-Engineered Next.js Website",
    },
    {
      id: "whatsapp-ai",
      title: "24/7 WhatsApp AI Agents",
      icon: MessageCircle,
      category: "META CLOUD API",
      tagline: "Instant 2-second replies and automated appointment booking.",
      image: "/images/redesign/service-whatsapp-ai.jpg",
      features: ["Official Cloud API", "30s Slot Booking", "Auto CRM Sync"],
      href: "/services/business-automation",
      bookingTrack: "24/7 WhatsApp AI Receptionist & Automation",
    },
    {
      id: "clinic-systems",
      title: "Clinic & Healthcare Suites",
      icon: Activity,
      category: "HEALTHCARE SYSTEMS",
      tagline: "Live patient queues, doctor slots, and WhatsApp report dispatch.",
      image: "/images/redesign/industry-clinic-visual.jpg",
      features: ["Token Queue Engine", "Multi-Branch RBAC", "ABDM & HIPAA Ready"],
      href: "/services/clinic-website-and-appointment-system",
      bookingTrack: "Healthcare & Clinic Booking Suite",
    },
    {
      id: "custom-software",
      title: "Custom ERP & CRM Software",
      icon: Layers,
      category: "ENTERPRISE OPS",
      tagline: "Tailored business dashboards replacing manual spreadsheets.",
      image: "/images/services/custom-software.jpg",
      features: ["Automated Invoicing", "PostgreSQL & Redis", "100% Code Ownership"],
      href: "/services/custom-software",
      bookingTrack: "Custom SaaS, ERP & CRM Architecture",
    },
    {
      id: "saas-development",
      title: "Multi-Tenant SaaS Cloud",
      icon: Cloud,
      category: "SCALABLE SAAS",
      tagline: "Production SaaS platforms engineered for scale from Day 1.",
      image: "/images/redesign/service-saas-cloud.jpg",
      features: ["Tenant Isolation", "Stripe / UPI Billing", "Global Edge CDN"],
      href: "/services/saas-development",
      bookingTrack: "Custom SaaS, ERP & CRM Architecture",
    },
    {
      id: "ai-development",
      title: "Enterprise AI & RAG Copilots",
      icon: Sparkles,
      category: "LLM PIPELINES",
      tagline: "Private AI assistants trained on your docs & business workflows.",
      image: "/images/services/ai-development.jpg",
      features: ["Private Vector DB", "Document OCR", "Zero Public Retention"],
      href: "/services/ai-development",
      bookingTrack: "AI Agents & Enterprise RAG Pipeline",
    },
  ];

  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden bg-white"
      id="services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Minimal Visual Header */}
        <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
                CORE CAPABILITIES
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.12]">
              Software &amp;{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Autonomous AI Systems.
              </span>
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors group shrink-0"
          >
            <span>All Service Specs</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </GsapReveal>

        {/* Visual Cards Grid */}
        <GsapStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {servicesList.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                data-gsap-card
                className="group rounded-3xl bg-white border border-slate-200/90 hover:border-emerald-500/50 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden shadow-[0_4px_25px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_45px_rgba(15,23,42,0.09)] flex flex-col justify-between text-left"
              >
                <div>
                  <div className="relative w-full aspect-[16/9] bg-slate-900 border-b border-slate-100 overflow-hidden">
                    <Image
                      src={srv.image}
                      alt={srv.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/80 flex items-center justify-center text-slate-900 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors z-20">
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-emerald-900 uppercase px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-emerald-200/80">
                        {srv.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <Link href={srv.href} className="block">
                      <h3 className="text-xl font-black text-slate-950 tracking-tight group-hover:text-emerald-600 transition-colors">
                        {srv.title}
                      </h3>
                    </Link>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {srv.tagline}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {srv.features.map((feat, fIdx) => (
                        <span
                          key={fIdx}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openBookingModal(srv.bookingTrack)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-950 hover:bg-emerald-600 text-white shadow-xs transition-all cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Service</span>
                  </button>

                  <Link
                    href={srv.href}
                    className="inline-flex items-center justify-center gap-1 py-2.5 px-3.5 rounded-xl text-xs font-bold bg-slate-50 hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 transition-all"
                  >
                    <span>Specs</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </GsapStaggerGroup>
      </div>
    </section>
  );
}
