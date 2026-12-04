import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import ServicesSection from "@/components/ServicesSection";
import ServiceBookingSection from "@/components/ServiceBookingSection";
import TechStackGrid from "@/components/TechStackGrid";
import CtaBanner from "@/components/CtaBanner";
import { getSiteContent } from "@/lib/storage";

export const metadata: Metadata = {
  title: "End-to-End Technology Solutions — CODUBE Services",
  description:
    "From high-performing Next.js web platforms to custom enterprise software and 24/7 WhatsApp AI automation — explore CODUBE capabilities and book your service track.",
  alternates: {
    canonical: "https://www.codube.com/services",
  },
};

export default function ServicesPage() {
  const content = getSiteContent();

  return (
    <div className="pt-28 pb-0 bg-white min-h-screen">
      {/* Studio Visual Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-emerald-700 tracking-wide uppercase">
              END-TO-END CAPABILITIES
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
            Engineered for Revenue &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Autonomous Scale.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We combine modern full-stack software architecture with conversion engineering and official Meta WhatsApp AI automation — delivered turnkey with 100% IP ownership.
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 p-2 sm:p-3 shadow-lg">
          <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden bg-slate-900">
            <Image
              src="/images/redesign/service-saas-cloud.jpg"
              alt="Codube Full-Stack Software & Cloud Architecture"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex flex-wrap items-center gap-2.5 text-xs font-mono font-bold text-white">
              <span className="px-3 py-1 rounded-full bg-emerald-500 text-slate-950">
                NEXT.JS 14 EDGE
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                24/7 WHATSAPP AI
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                100% CODE OWNERSHIP
              </span>
            </div>
          </div>
        </div>
      </div>

      <ServicesSection content={content} showAll={true} />
      <ServiceBookingSection />
      <TechStackGrid content={content} />
      <CtaBanner content={content} />
    </div>
  );
}
