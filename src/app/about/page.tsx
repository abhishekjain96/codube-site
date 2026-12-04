import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import WhyChooseUs from "@/components/WhyChooseUs";
import FounderSection from "@/components/FounderSection";
import TechStackGrid from "@/components/TechStackGrid";
import CtaBanner from "@/components/CtaBanner";
import { getSiteContent } from "@/lib/storage";
import { Trophy, Code2, Users, Rocket, ArrowUpRight, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "About CODUBE — Software, AI & Automation Engineering Studio",
  description:
    "Led by Abhishek Jain (1st Rank National Hackathon Winner), CODUBE engineers sub-second web platforms, custom SaaS software, and 24/7 WhatsApp AI automation with 100% IP ownership.",
  alternates: {
    canonical: "https://www.codube.com/about",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function AboutPage() {
  const content = getSiteContent();

  const values = [
    {
      title: "Championship Precision",
      desc: "We approach production software with the exact speed, rigor, and zero-defect engineering required to win national coding hackathons.",
      icon: Trophy,
    },
    {
      title: "Conversion & Revenue First",
      desc: "Code is a growth engine. We prioritize sub-second mobile speeds, clear user journeys, and measurable booking conversions.",
      icon: Rocket,
    },
    {
      title: "Modern Edge Architecture",
      desc: "Engineered on Next.js 14, TypeScript, Serverless Edge, and private RAG pipelines. Zero legacy bloat, 100% future-proof.",
      icon: Code2,
    },
    {
      title: "Direct Founder Access",
      desc: "Work straight with senior engineering leadership. No agency middlemen, no retainer traps, and 100% source code ownership.",
      icon: Users,
    },
  ];

  return (
    <div className="pt-28 bg-white min-h-screen text-slate-900 overflow-x-clip relative">
      {/* Studio Editorial Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
        <div className="text-center max-w-4xl mx-auto space-y-5 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
              SOFTWARE • AI • AUTOMATION STUDIO
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
            We Turn Ambitious Ideas Into{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              High-Impact Digital Products.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            From custom full-stack software and scalable SaaS platforms to 24/7 WhatsApp AI automation, CODUBE engineers technology that helps clinics, startups, and enterprises scale effortlessly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Strategy Call</span>
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 transition-all"
            >
              <span>Explore Case Studies</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* High-Res Studio Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 p-2 sm:p-3 shadow-xl">
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-900">
            <Image
              src="/images/redesign/about-studio-banner.jpg"
              alt="Codube Engineering Studio Workspace"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 text-white text-left">
              <div className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                THE CODUBE ENGINEERING STANDARD
              </div>
              <div className="text-sm sm:text-lg font-black">
                Built with Championship Speed &amp; 100% Full IP Handover
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <section className="py-14 border-y border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl p-6 bg-white border border-slate-200 shadow-sm hover:border-emerald-500/45 hover:shadow-md hover:-translate-y-1 transition-all space-y-3 text-left"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-950">{v.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <WhyChooseUs content={content} />
      <FounderSection content={content} />
      <TechStackGrid content={content} />
      <CtaBanner content={content} />
    </div>
  );
}
