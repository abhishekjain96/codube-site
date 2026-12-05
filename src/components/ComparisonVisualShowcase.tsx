"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, XCircle, Sparkles, Clock, Zap, GitBranch, MessageSquare } from "lucide-react";
import { GsapReveal } from "./GsapAnimations";

interface ComparisonVisualShowcaseProps {
  cityName?: string;
}

const COMPARISON_PILLARS = [
  {
    id: "prototype",
    step: "01 • RAPID STAGING",
    label: "First Interactive Prototype",
    headline: "See It Working in 48 Hours.",
    typical: "4–6 weeks for static wireframes",
    codube: "48 hours — click it on a live URL",
    metric: "10x Faster",
    image: "/images/redesign/compare-prototype-48h.jpg",
    imageAlt: "Interactive 48-hour live staging dashboard preview on desktop and smartphone",
    icon: Clock,
  },
  {
    id: "speed",
    step: "02 • SPEED-TO-LEAD",
    label: "Lead & Client Response Speed",
    headline: "Capture Leads While Competitors Sleep.",
    typical: "Manual inbox checked hours later",
    codube: "Instant < 2s AI reply & auto-booking",
    metric: "< 2s Reply",
    image: "/images/redesign/compare-speed-2s.jpg",
    imageAlt: "Instant sub-2-second AI response and automated calendar booking interface",
    icon: Zap,
  },
  {
    id: "ownership",
    step: "03 • ZERO LOCK-IN",
    label: "Source Code & IP Ownership",
    headline: "Your Repo. Your Cloud. Full Freedom.",
    typical: "Locked in proprietary CMS / retainers",
    codube: "100% Day-1 GitHub repo in your name",
    metric: "100% Yours",
    image: "/images/redesign/compare-github-ip.jpg",
    imageAlt: "Glassmorphic source code vault showing GitHub branch ownership and brushed titanium lock",
    icon: GitBranch,
  },
  {
    id: "accountability",
    step: "04 • FOUNDER-LED",
    label: "Communication & Accountability",
    headline: "Direct Access to Your Lead Architect.",
    typical: "Junior account managers & slow tickets",
    codube: "Direct Slack/WhatsApp with lead architect",
    metric: "1-on-1 Direct",
    image: "/images/redesign/compare-architect-direct.jpg",
    imageAlt: "Overhead studio desk with dark MacBook Pro architecture blueprint and live phone engineering sync",
    icon: MessageSquare,
  },
];

export default function ComparisonVisualShowcase({
  cityName,
}: ComparisonVisualShowcaseProps) {
  return (
    <div className="space-y-6">
      {COMPARISON_PILLARS.map((item, idx) => {
        const Icon = item.icon;
        const imageFirstOnDesktop = idx % 2 === 0;

        return (
          <GsapReveal key={item.id} delay={idx * 0.06}>
            <div className="group relative rounded-3xl overflow-clip bg-gradient-to-br from-slate-950 via-[#06221c] to-slate-900 border border-emerald-500/20 hover:border-emerald-400/50 shadow-xl hover:shadow-[0_24px_60px_rgba(16,185,129,0.14)] transition-all duration-300">
              {/* Subtle radial highlight */}
              <div
                className="absolute inset-0 pointer-events-none opacity-40 group-hover:opacity-65 transition-opacity"
                style={{
                  background:
                    idx % 2 === 0
                      ? "radial-gradient(circle at 15% 50%, rgba(16,185,129,0.16), transparent 55%)"
                      : "radial-gradient(circle at 85% 50%, rgba(20,184,166,0.16), transparent 55%)",
                }}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10">
                {/* Visual Gradient Image Side */}
                <div
                  className={`lg:col-span-7 relative overflow-hidden bg-slate-950 ${
                    imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative aspect-[16/9] w-full h-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 680px"
                      quality={82}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20 pointer-events-none" />

                  {/* Floating Metric Badge on Image Corner */}
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-emerald-400/35 text-[11px] font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    <span>{item.step}</span>
                  </div>

                  <div className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-mono font-black shadow-lg">
                    {item.metric}
                  </div>
                </div>

                {/* Comparison Copy Side */}
                <div
                  className={`lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-5 text-left ${
                    imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                      {item.headline}
                    </h3>
                    {cityName && (
                      <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                        Verified Standard for {cityName} Teams
                      </p>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {/* Slow Agency */}
                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/25 text-xs sm:text-sm text-rose-200">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 block font-bold">
                          Slow Agency
                        </span>
                        <span className="line-through opacity-85">{item.typical}</span>
                      </div>
                    </div>

                    {/* Codube Standard */}
                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs sm:text-sm text-white shadow-inner">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 block font-bold">
                          Codube Standard
                        </span>
                        <span className="font-bold text-white">{item.codube}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GsapReveal>
        );
      })}
    </div>
  );
}
