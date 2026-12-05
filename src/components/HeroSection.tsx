"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroLiveGraphic from "./HeroLiveGraphic";
import { openBookingModal } from "./BookingModal";
import {
  ArrowUpRight,
  Bot,
  TrendingUp,
  Clock,
  Sparkles,
  ChevronDown,
  MessageCircle,
  Calendar,
  ShieldCheck,
  Monitor,
  Layers,
  Eye,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroSectionProps {
  content?: any;
}

const HERO_TABS = [
  {
    id: "studio",
    label: "Studio Showcase",
    icon: Monitor,
    badge: "PRODUCTION TELEMETRY • 99.98% UPTIME",
    image: "/images/redesign/hero-studio-showcase.jpg",
    alt: "Codube Custom SaaS Analytics & 24/7 WhatsApp AI Platform",
  },
  {
    id: "whatsapp",
    label: "24/7 AI Flow",
    icon: MessageCircle,
    badge: "META CLOUD API • < 2 SEC REPLY",
    image: "/images/redesign/service-whatsapp-ai.jpg",
    alt: "24/7 WhatsApp AI Receptionist Booking & CRM Pipeline",
  },
  {
    id: "live",
    label: "Live Operations UI",
    icon: Layers,
    badge: "INTERACTIVE ARCHITECTURE",
  },
] as const;

export default function HeroSection({ content }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const [heroView, setHeroView] = useState<"studio" | "whatsapp" | "live">("studio");

  useEffect(() => {
    const el = containerRef.current;
    const card = showcaseRef.current;
    const head = headlineRef.current;
    if (!el || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (head) {
        gsap.fromTo(
          head.querySelectorAll("[data-hero-line]"),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      gsap.fromTo(
        card,
        { scale: 0.96, y: 12 },
        {
          scale: 1,
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const activeTab = HERO_TABS.find((t) => t.id === heroView) || HERO_TABS[0];

  return (
    <section
      ref={containerRef}
      className="relative w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white via-slate-50/90 to-white pt-28 sm:pt-36 pb-14 px-4"
    >
      {/* Ambient Gradient Mesh & Grid */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] sm:w-[1150px] h-[540px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(16,185,129,0.17),transparent_70%)] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.38] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#E2E8F0 1px, transparent 1px), linear-gradient(90deg, #E2E8F0 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-1 sm:px-6 lg:px-8 text-center space-y-6 w-full">
        {/* Top Authority Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs max-w-full"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="text-[10px] sm:text-xs font-mono font-bold text-slate-800 tracking-wider uppercase truncate">
            48-HR LIVE STAGING • 100% GITHUB IP • 7-DAY LAUNCH
          </span>
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 hidden sm:inline shrink-0" />
        </motion.div>

        {/* Crisp Luxury Editorial Headline (Zero Jerky Typewriter) */}
        <div ref={headlineRef} className="space-y-3">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-black tracking-tight text-slate-950 leading-[1.08]">
            <span data-hero-line className="block">
              High-Speed Websites &amp; AI Agents
            </span>
            <span
              data-hero-line
              className="block mt-1.5 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-700 bg-clip-text text-transparent pb-1"
            >
              Engineered to Book Clients 24/7.
            </span>
          </h1>
        </div>

        {/* Minimal 1-Line Value Prop */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
        >
          Sub-second Next.js platforms and official WhatsApp AI receptionists —{" "}
          <strong className="text-slate-950 underline decoration-emerald-500 decoration-2 underline-offset-4">
            built turnkey in 7 days with Day-1 source code ownership.
          </strong>
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1 w-full max-w-md sm:max-w-none mx-auto"
        >
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-[0_8px_28px_rgba(16,185,129,0.38)] transition-all active:scale-95 group cursor-pointer"
          >
            <Calendar className="w-4 h-4 stroke-[2.5]" />
            <span>Book a Service Now</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("ai-simulator")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-xs sm:text-sm font-semibold text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition-all cursor-pointer"
          >
            <Bot className="w-4 h-4 text-emerald-600" />
            <span>Try Interactive AI Demo</span>
          </button>
        </motion.div>

        {/* Compact Visual Trust Chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 py-2.5 px-5 rounded-2xl bg-white/95 border border-slate-200/80 text-xs text-slate-800 shadow-xs"
        >
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            3x More Bookings
          </span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Eye className="w-3.5 h-3.5 text-emerald-600" />
            48-Hr Live Staging
          </span>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            7-Day Launch
          </span>
          <span className="text-slate-300 hidden md:inline">•</span>
          <span className="hidden md:inline-flex items-center gap-1.5 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            100% IP Ownership
          </span>
        </motion.div>

        {/* GSAP Parallax Interactive Visual Showcase */}
        <div ref={showcaseRef} className="pt-4 max-w-5xl mx-auto w-full relative z-20">
          {/* Interactive Switcher Pills */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex flex-wrap justify-center items-center p-1 rounded-full bg-slate-100 border border-slate-200 shadow-2xs gap-1">
              {HERO_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = heroView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setHeroView(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-white text-slate-950 shadow-xs"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 bg-white p-2 sm:p-3 shadow-[0_24px_70px_-15px_rgba(15,23,42,0.14)]">
            <AnimatePresence mode="wait">
              {activeTab.id === "live" ? (
                <motion.div
                  key="live"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl overflow-hidden"
                >
                  <HeroLiveGraphic />
                </motion.div>
              ) : (
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900 group"
                >
                  <Image
                    src={activeTab.image}
                    alt={activeTab.alt}
                    fill
                    priority
                    quality={82}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 1050px"
                  />
                  <div className="absolute top-3 left-3 sm:top-5 sm:left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/15 text-[10px] sm:text-xs font-mono font-bold text-white shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{activeTab.badge}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBookingModal()}
                    className="hidden sm:inline-flex items-center gap-2 absolute bottom-4 right-4 px-4 py-2 rounded-full bg-white/95 hover:bg-emerald-600 text-slate-950 hover:text-white border border-slate-200 text-xs font-bold shadow-lg backdrop-blur-md transition-all cursor-pointer"
                  >
                    <span>Book This For Your Brand</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="pt-2 flex flex-col items-center justify-center gap-1 text-slate-400 cursor-pointer"
          onClick={() => scrollToSection("visual-showcase")}
        >
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-slate-500 font-semibold">
            SCROLL TO EXPLORE
          </span>
          <ChevronDown className="w-4 h-4 text-emerald-600" />
        </motion.div>
      </div>
    </section>
  );
}
