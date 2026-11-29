"use client";

import React from "react";
import { PulseFitHero } from "@/components/ui/pulse-fit-hero";

export default function PulseFitHeroDemo() {
  const handleContact = () => {
    window.open("https://wa.me/919672660338?text=Hi%20Abhishek,%20I%20want%20to%20discuss%20a%20project%20with%20Codube.", "_blank");
  };

  const handleStrategyCall = () => {
    window.location.href = "/contact";
  };

  return (
    <PulseFitHero
      logo={
        <div className="flex items-center gap-2.5">
          <svg className="w-8 h-8 shrink-0" viewBox="0 0 72 72" fill="none">
            <defs>
              <linearGradient id="demoTopGrad" x1="8" y1="34" x2="54" y2="12" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="demoSpineGrad" x1="16" y1="14" x2="16" y2="58" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#047857" />
                <stop offset="45%" stopColor="#059669" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
              <linearGradient id="demoBottomGrad" x1="16" y1="48" x2="56" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#047857" />
                <stop offset="45%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>
            <path d="M18 14 L18 50 C18 55 21 59 25 61 L11 52 C7.5 50 5 46 5 41.5 L5 24.5 C5 20 7.5 16 11 14 Z" fill="url(#demoSpineGrad)" />
            <path d="M14 16 L48 16 C53 16 57 19.5 58 24.5 L50 31 C48 27.5 44.5 25.5 39 25.5 L18 25.5 Z" fill="url(#demoTopGrad)" />
            <path d="M18 45.5 L40 45.5 C44.5 45.5 48.5 43.5 50.5 39.5 L58.5 46.5 C56.5 52 52 56 46 56 L15 56 Z" fill="url(#demoBottomGrad)" />
          </svg>
          <span className="font-black text-2xl tracking-tight text-slate-950">
            Codube<span className="text-emerald-500">.</span>
          </span>
        </div>
      }
      navigation={[
        { label: "Services", onClick: () => (window.location.href = "/services") },
        { label: "Free Tools", onClick: () => (window.location.href = "/tools") },
        { label: "About Lead Architect", onClick: () => (window.location.href = "/about") },
        { label: "Sitemap Directory", onClick: () => (window.location.href = "/sitemap-directory") },
      ]}
      ctaButton={{
        label: "Book Strategy Call",
        onClick: handleStrategyCall,
      }}
      title={
        <span>
          Turn Visitors Into Paying Clients With{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
            High-Speed Web &amp; AI Systems
          </span>
        </span>
      }
      subtitle="Custom clinic platforms, enterprise ERPs, and 24/7 WhatsApp AI receptionist bots engineered by a 1st Rank National Hackathon winner. Delivered turnkey in 7 days with 100% full GitHub source code ownership."
      primaryAction={{
        label: "Chat with Abhishek on WhatsApp",
        onClick: handleContact,
      }}
      secondaryAction={{
        label: "Explore Turnkey Packages",
        onClick: () => (window.location.href = "/services"),
      }}
      disclaimer="*Guaranteed 7-Day Turnaround • 100% Full Source Code & GitHub IP Ownership"
      socialProof={{
        avatars: [
          "/images/founder-avatar.png",
          "/images/abhishek-photo.png",
        ],
        text: "Led by Abhishek Jain (1st Rank National Hackathon Winner)",
        badge: "50,000+ Enrolled Doctors",
      }}
      programs={[
        {
          image: "/images/services/clinic-systems.jpg",
          category: "HEALTHCARE AI",
          title: "Live Clinic Suite & WhatsApp Automated Booking",
          metrics: "ABDM & HIPAA Certified",
          onClick: () => (window.location.href = "/services/clinic-website-and-appointment-system"),
        },
        {
          image: "/images/services/custom-software.jpg",
          category: "OPERATIONS ENGINE",
          title: "Enterprise ERP & Automated CRM Hub",
          metrics: "99.98% Live Uptime",
          onClick: () => (window.location.href = "/services/custom-software-development-company"),
        },
        {
          image: "/images/services/ai-development.jpg",
          category: "AUTONOMOUS RAG",
          title: "24/7 WhatsApp AI Receptionist & Chat Copilot",
          metrics: "Sub-420ms Latency",
          onClick: () => (window.location.href = "/services/ai-workflow-automation-services"),
        },
        {
          image: "/images/hero-laptop.png",
          category: "NEXT.JS 14 PLATFORMS",
          title: "High-Converting Sub-Second Corporate Web Apps",
          metrics: "99+ PageSpeed Score",
          onClick: () => (window.location.href = "/services/website-development-company"),
        },
        {
          image: "/images/scantaker-mockup.png",
          category: "CLINICAL PORTAL",
          title: "ScanTaker Doctor & Diagnostic Network",
          metrics: "50,000+ Active Doctors",
          onClick: () => (window.location.href = "/about"),
        },
      ]}
    />
  );
}
