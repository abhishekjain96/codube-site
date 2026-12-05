import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import TiltCard3D from "@/components/TiltCard3D";
import CtaBanner from "@/components/CtaBanner";
import { getSiteContent } from "@/lib/storage";

export const metadata: Metadata = {
  title: "ScanTaker Case Study — Diagnostic Booking Platform | Codube",
  description:
    "How Codube engineered ScanTaker, a complete MRI & CT scan diagnostic booking platform for healthcare patients and imaging centers in Jaipur.",
  alternates: {
    canonical: "https://codube.com/work/scantaker",
  },
};

export default function ScanTakerDetailPage() {
  const content = getSiteContent();

  const features = [
    {
      title: "Patient Booking Portal",
      desc: "Fast, transparent booking flow allowing patients to compare MRI & CT scan facilities across trusted diagnostic centers and confirm appointments in under 60 seconds.",
    },
    {
      title: "Multi-Center Admin Suite",
      desc: "Dedicated dashboard for diagnostic centers to manage slot capacities, doctor availability, appointment queues, and walk-ins.",
    },
    {
      title: "Real-Time Slot Locking",
      desc: "High-concurrency database transactions preventing double-booking of high-value scanner equipment.",
    },
    {
      title: "Automated WhatsApp Alerts",
      desc: "Instant pre-scan preparation guidelines (fasting, contrast instructions) and direct digital report delivery via WhatsApp.",
    },
    {
      title: "Secure Radiologist Portal",
      desc: "HIPAA-aligned encrypted cloud storage for DICOM files, MRI films, and diagnostic reports accessible securely by referring physicians.",
    },
    {
      title: "Billing & Reconciliation Engine",
      desc: "Automated reconciliation between diagnostic centers, referral doctors, and payment gateways with instant digital receipts.",
    },
  ];

  const techStack = [
    "Next.js 14 (App Router)",
    "React 18 & TypeScript",
    "Tailwind CSS & Framer Motion",
    "Node.js Microservices",
    "PostgreSQL Relational DB",
    "AWS S3 & CloudFront CDN",
    "Meta WhatsApp Cloud API",
  ];

  return (
    <div className="pt-28 pb-10 bg-gradient-to-b from-white via-slate-50/70 to-white text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Case Studies</span>
          </Link>
        </div>

        {/* Project Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-bold tracking-wider text-emerald-700">
                FEATURED CASE STUDY 01
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live in Production
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight">
              ScanTaker
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-slate-800">
              A complete diagnostic booking platform for MRI &amp; CT scans in Jaipur.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              A real-world healthcare platform that simplifies MRI and CT scan booking, diagnostic center coordination, and automated WhatsApp patient operations across multi-center imaging networks.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent("Healthcare & Clinic Booking Suite")}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Similar System</span>
              </Link>

              <a
                href="https://scantaker.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs transition-colors group"
              >
                <span>Visit Live Project</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <TiltCard3D intensity={12}>
              <div className="relative rounded-3xl p-3 bg-white border border-slate-200 shadow-xl overflow-hidden">
                <Image
                  src="/images/scantaker-mockup.png"
                  alt="ScanTaker Diagnostic Booking Platform Mockup"
                  width={640}
                  height={440}
                  priority
                  className="w-full h-auto object-cover rounded-2xl"
                />
              </div>
            </TiltCard3D>
          </div>
        </div>

        {/* Impact Bar */}
        <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 p-6 sm:p-10 mb-16 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-800 text-center sm:text-left">
            <div className="sm:px-6 first:pl-0 pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 mb-1">
                70% Faster
              </div>
              <div className="text-xs sm:text-sm font-bold text-white">Booking Flow</div>
              <div className="text-xs text-slate-400 mt-1">
                From 25 minutes on phone to under 60 seconds online
              </div>
            </div>

            <div className="sm:px-6 pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 mb-1">
                15+ Centers
              </div>
              <div className="text-xs sm:text-sm font-bold text-white">
                Connected Imaging Network
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Managing live MRI &amp; CT scanner slot queues
              </div>
            </div>

            <div className="sm:px-6 pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 mb-1">
                4.9 / 5.0
              </div>
              <div className="text-xs sm:text-sm font-bold text-white">
                Patient Satisfaction
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Automated WhatsApp reminders &amp; instant report dispatch
              </div>
            </div>
          </div>
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 text-left">
          <div className="rounded-3xl p-8 bg-white border border-slate-200 shadow-sm space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-600">
              THE CHALLENGE
            </span>
            <h2 className="text-2xl font-black text-slate-950">
              Manual Booking Bottlenecks &amp; Scanner Downtime
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Diagnostic centers faced severe booking drop-offs due to uncoordinated telephone inquiries, slow manual confirmations, and high patient no-show rates. Patients lacked a unified way to locate certified 1.5T/3T MRI facilities and instant slot openings.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-700">
              <li>• Up to 40% patient inquiry drop-off over busy telephone queues</li>
              <li>• Risk of double-booking high-throughput diagnostic imaging scanners</li>
              <li>• Patients arriving without pre-scan fasting or preparation instructions</li>
            </ul>
          </div>

          <div className="rounded-3xl p-8 bg-emerald-50/60 border border-emerald-200 shadow-sm space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
              THE CODUBE SOLUTION
            </span>
            <h2 className="text-2xl font-black text-slate-950">
              High-Throughput Multi-Tenant Healthcare Architecture
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Codube engineered an end-to-end digital ecosystem connecting patients directly with diagnostic centers—featuring sub-second center discovery, real-time slot locking, and automated WhatsApp alert dispatch.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-800 font-medium">
              <li>✓ Instant slot discovery and real-time calendar reservation</li>
              <li>✓ Automated SMS &amp; WhatsApp pre-scan preparation alerts</li>
              <li>✓ Encrypted radiologist report upload and instant doctor sharing</li>
            </ul>
          </div>
        </div>

        {/* Features Breakdown */}
        <div className="space-y-8 mb-16 text-left">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
              CORE ARCHITECTURE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              System Features &amp; Modules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl p-6 bg-white border border-slate-200 hover:border-emerald-500/50 hover:shadow-md transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-950">{feat.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Used */}
        <div className="rounded-3xl p-8 bg-white border border-slate-200 shadow-sm space-y-6 mb-16 text-left">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-emerald-700">
            Technologies &amp; Infrastructure
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* In-House Engineering Ownership Note */}
        <div className="p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 border-l-8 border-l-emerald-500 space-y-4 mb-12 text-left shadow-lg">
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            ScanTaker is a flagship in-house healthcare diagnostics platform engineered, operated, and continuously scaled by Codube — reducing diagnostic booking turnaround by 70% across 15+ MRI &amp; CT imaging centers with sub-2-second WhatsApp slot notifications.
          </p>
          <div className="text-xs font-bold text-emerald-400">
            — Flagship In-House Platform Engineered by Codube (<a href="https://scantaker.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-emerald-300">scantaker.com</a>)
          </div>
        </div>
      </div>

      <CtaBanner content={content} />
    </div>
  );
}
