"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import WalkthroughModal from "./WalkthroughModal";
import { openBookingModal } from "./BookingModal";
import { GsapReveal, GsapParallax } from "./GsapAnimations";
import {
  ArrowUpRight,
  Play,
  TrendingUp,
  Users,
  ShieldCheck,
  Layers,
  Award,
  CheckCircle,
  Calendar,
  Sparkles,
} from "lucide-react";

interface FeaturedProjectsProps {
  content?: any;
}

export default function FeaturedProjects({ content }: FeaturedProjectsProps) {
  const [selectedWalkthrough, setSelectedWalkthrough] = useState<any | null>(null);

  const defaultProjects = [
    {
      id: "scantaker",
      badge: "FLAGSHIP IN-HOUSE PLATFORM 01 • HEALTHCARE DIAGNOSTICS",
      title: "ScanTaker",
      status: "In-House Production Platform",
      tagline: "Instant MRI & CT Scan Booking Engine",
      image: "/images/redesign/project-scantaker-showcase.jpg",
      liveUrl: "https://scantaker.com",
      tags: ["70% Faster Booking", "15+ Scan Centers", "WhatsApp Reports"],
      results: [
        { metric: "70%", label: "Faster Patient Booking", icon: "trending-up" },
        { metric: "15+", label: "Diagnostic Centers Live", icon: "users" },
        { metric: "< 2s", label: "WhatsApp Slot Alerts", icon: "shield-check" },
      ],
    },
    {
      id: "medlearnings",
      badge: "FLAGSHIP IN-HOUSE PLATFORM 02 • MEDICAL EDTECH",
      title: "MedLearnings",
      status: "In-House Production Platform",
      tagline: "Clinical Video LMS & CME Certification Suite",
      image: "/images/redesign/project-medlearnings-showcase.jpg",
      liveUrl: "https://medlearnings.com",
      tags: ["5,000+ Doctors", "Live Webinars", "Auto Certificates"],
      results: [
        { metric: "5,000+", label: "Enrolled Physicians", icon: "layers" },
        { metric: "Live", label: "Interactive Webinars", icon: "users" },
        { metric: "100%", label: "Auto Certification", icon: "award" },
      ],
    },
  ];

  const rawProjects =
    content?.projects && content.projects.length > 0 ? content.projects : defaultProjects;

  const projects = rawProjects.map((p: any, idx: number) => {
    const id = p.id || `project-${idx + 1}`;
    const fallback =
      defaultProjects.find((dp) => dp.id === id) || defaultProjects[idx % defaultProjects.length];

    const title = p.name || p.title || fallback.title;
    const badge = p.badge || fallback.badge;
    const status = p.status || "Live Production";
    const tagline = p.tagline || fallback.tagline;

    // Prefer crisp bespoke showcase render if legacy mockup path was stored
    let image = p.image || fallback.image;
    if (image === "/images/scantaker-mockup.png") {
      image = "/images/redesign/project-scantaker-showcase.jpg";
    } else if (image === "/images/medlearnings-mockup.png") {
      image = "/images/redesign/project-medlearnings-showcase.jpg";
    }

    const liveUrl = p.liveUrl || fallback.liveUrl || "#";
    const tags = Array.isArray(p.tags) ? p.tags.slice(0, 3) : fallback.tags;

    const resultsList = Array.isArray(p.results)
      ? p.results.slice(0, 3).map((r: any, rIdx: number) => {
          const fallbackMetric = fallback.results[rIdx]?.metric || "Live";
          const rawLabel =
            typeof r === "string" ? r : r.label || r.title || fallback.results[rIdx]?.label;
          return {
            metric: r.metric || fallbackMetric,
            label: rawLabel,
            icon: r.icon || fallback.results[rIdx]?.icon || "check",
          };
        })
      : fallback.results;

    return {
      id,
      title,
      badge,
      status,
      tagline,
      description: tagline,
      image,
      liveUrl,
      tags,
      results: resultsList,
    };
  });

  const getResultIcon = (iconName: string) => {
    switch (iconName) {
      case "trending-up":
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case "users":
        return <Users className="w-4 h-4 text-emerald-400" />;
      case "shield-check":
        return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
      case "layers":
        return <Layers className="w-4 h-4 text-emerald-400" />;
      case "award":
        return <Award className="w-4 h-4 text-emerald-400" />;
      default:
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white"
      id="work"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Crisp Visual-First Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
                FLAGSHIP IN-HOUSE PLATFORMS ENGINEERED BY CODUBE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
              Visual Proof.{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                In-House Production Platforms.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 max-w-sm text-left md:text-right font-medium">
            Flagship in-house platforms engineered and operated by Codube — built for sub-second speed, automated bookings, and real-world scale.
          </p>
        </div>

        {/* Alternating Obsidian-Emerald Gradient Showcase Cards */}
        <div className="space-y-10">
          {projects.map((proj: any, idx: number) => {
            const visualFirst = idx % 2 === 1;

            return (
              <GsapReveal key={proj.id} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-slate-950 via-[#06221c] to-slate-900 border border-emerald-500/25 hover:border-emerald-400/55 transition-all duration-300 overflow-clip shadow-2xl p-5 sm:p-8 lg:p-10 text-white"
                >
                  {/* Radial Ambient Accent */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-45"
                    style={{
                      background: visualFirst
                        ? "radial-gradient(circle at 20% 35%, rgba(16,185,129,0.22), transparent 55%)"
                        : "radial-gradient(circle at 80% 35%, rgba(16,185,129,0.22), transparent 55%)",
                    }}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
                    {/* BIG VISUAL SHOWCASE STAGE (7 Columns — Unobstructed Product Render) */}
                    <div
                      className={`lg:col-span-7 ${
                        visualFirst ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div
                        onClick={() => setSelectedWalkthrough(proj)}
                        className="relative group cursor-pointer rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-slate-950 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                      >
                        <GsapParallax speed={10}>
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <Image
                              src={proj.image}
                              alt={`${proj.title} Interactive Platform Showcase`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 720px"
                              quality={82}
                              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                          </div>
                        </GsapParallax>

                        {/* Top-Left Live Tag */}
                        <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-emerald-400/40 text-[11px] font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          <span>{proj.status}</span>
                        </div>

                        {/* Clean Corner Play CTA Pill (Leaves Center Screen 100% Clear!) */}
                        <div className="absolute bottom-3.5 right-3.5 px-4 py-2 rounded-full bg-white/95 text-slate-950 border border-white/40 backdrop-blur-md flex items-center gap-2 text-xs font-bold shadow-xl group-hover:bg-emerald-400 transition-colors">
                          <span className="w-5 h-5 rounded-full bg-slate-950 text-white flex items-center justify-center">
                            <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                          </span>
                          <span>60s Walkthrough</span>
                        </div>
                      </div>
                    </div>

                    {/* MINIMAL HIGH-IMPACT VALUE COLUMN (5 Columns) */}
                    <div
                      className={`lg:col-span-5 space-y-6 text-left ${
                        visualFirst ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="space-y-3">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{proj.badge}</span>
                        </span>

                        <Link href={`/work/${proj.id}`} className="block group/title">
                          <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight group-hover/title:text-emerald-400 transition-colors">
                            {proj.title}
                          </h3>
                        </Link>

                        <p className="text-base sm:text-lg font-medium text-slate-200 leading-snug">
                          {proj.tagline}
                        </p>
                      </div>

                      {/* 3 Crisp Bold Metric Tiles (Replaces Paragraphs!) */}
                      <div className="grid grid-cols-3 gap-2.5">
                        {proj.results.map((res: any, rIdx: number) => (
                          <div
                            key={rIdx}
                            className="p-3 sm:p-3.5 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-emerald-400/40 transition-colors"
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              {getResultIcon(res.icon)}
                            </div>
                            <div className="text-lg sm:text-2xl font-black text-emerald-400 font-mono leading-none">
                              {res.metric}
                            </div>
                            <div className="text-[10px] sm:text-[11px] font-medium text-slate-300 mt-1.5 leading-tight">
                              {res.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            openBookingModal(
                              "Custom SaaS, ERP & CRM Architecture",
                              `Interested in building a custom platform like ${proj.title}.`
                            )
                          }
                          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 transition-all active:scale-95 cursor-pointer"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>Book Similar System</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedWalkthrough(proj)}
                          className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-white/10 text-white hover:bg-white/20 border border-white/15 transition-all cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Demo</span>
                        </button>

                        <Link
                          href={`/work/${proj.id}`}
                          className="inline-flex items-center gap-1 px-3 py-3 text-xs sm:text-sm font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>

                        {proj.liveUrl && proj.liveUrl !== "#" && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-3 text-xs sm:text-sm font-semibold text-slate-200 hover:text-emerald-300 transition-colors"
                          >
                            <span>Live Platform</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </GsapReveal>
            );
          })}
        </div>
      </div>

      {/* 60s Live Walkthrough Video Modal */}
      {selectedWalkthrough && (
        <WalkthroughModal
          project={selectedWalkthrough}
          onClose={() => setSelectedWalkthrough(null)}
        />
      )}
    </section>
  );
}
