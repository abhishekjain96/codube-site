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
  title: "MedLearnings Case Study — Medical Education LMS Platform | Codube",
  description:
    "How Codube engineered MedLearnings, an advanced medical imaging LMS platform providing online clinical training, hands-on workshops, and certified webinars for healthcare professionals.",
  alternates: {
    canonical: "https://codube.com/work/medlearnings",
  },
};

export default function MedLearningsDetailPage() {
  const content = getSiteContent();

  const features = [
    {
      title: "Clinical Video LMS",
      desc: "Ultra-low-latency video streaming supporting high-bitrate diagnostic ultrasound and MRI imaging footage with variable speed playback and chapter bookmarks.",
    },
    {
      title: "Interactive Live Webinars",
      desc: "Integrated WebRTC & live chat enabling senior radiologists to host live interventional masterclasses with instant Q&A and screen-sharing.",
    },
    {
      title: "Automated CPD Certificates",
      desc: "Dynamic PDF certificate generation with unique cryptographically signed QR codes verifiable instantly by medical councils and hospitals.",
    },
    {
      title: "Diagnostic Quizzes & Assessments",
      desc: "Interactive case study quizzes where doctors diagnose sample scans before receiving feedback from course instructors.",
    },
    {
      title: "Multi-Tier Institutional Enrollment",
      desc: "Automated enrollment workflows, cohort licensing, and group access management for diagnostic hospital networks.",
    },
    {
      title: "Mobile-First Learning Experience",
      desc: "Optimized mobile web app allowing doctors to complete CME hours on-the-go between hospital patient shifts.",
    },
  ];

  const techStack = [
    "Next.js 14",
    "React 18 & TypeScript",
    "Tailwind CSS & Framer Motion",
    "Cloudflare Stream Video CDN",
    "Node.js Backend",
    "MongoDB High-Volume DB",
    "AWS SES & Certificate Engine",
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
                FEATURED CASE STUDY 02
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live in Production
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight">
              MedLearnings
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-slate-800">
              A specialized medical education platform for healthcare professionals.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Learn, train, and upskill with expert-led clinical courses, live webinars, and hands-on workshops in medical imaging, sonography, and patient care.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent("Custom SaaS, ERP & CRM Architecture")}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Similar LMS Platform</span>
              </Link>

              <a
                href="https://medlearnings.com"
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
                  src="/images/medlearnings-mockup.png"
                  alt="MedLearnings LMS Platform Mockup"
                  width={640}
                  height={530}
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
                5,000+ Doctors
              </div>
              <div className="text-xs sm:text-sm font-bold text-white">
                Enrolled Healthcare Professionals
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Active clinical learners across India and abroad
              </div>
            </div>

            <div className="sm:px-6 pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 mb-1">
                98% Completion
              </div>
              <div className="text-xs sm:text-sm font-bold text-white">
                Webinar Attendance Rate
              </div>
              <div className="text-xs text-slate-400 mt-1">
                High-engagement live streaming &amp; chat architecture
              </div>
            </div>

            <div className="sm:px-6 pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 mb-1">
                100% Automated
              </div>
              <div className="text-xs sm:text-sm font-bold text-white">
                Verifiable CPD Certificates
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Instant QR-code verification on completion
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
              Medical Video Latency &amp; Manual Certificate Ops
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Medical training requires crystal-clear video quality to evaluate ultrasound motion loops and MRI tissue differentiation. Generic LMS tools buffered heavily and required manual generation of medical credit certificates.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-700">
              <li>• Off-the-shelf LMS tools failed on high-frame-rate diagnostic video loops</li>
              <li>• Manual issuance of thousands of certificates created weeks of backlog</li>
              <li>• Low mobile engagement from busy practicing physicians</li>
            </ul>
          </div>

          <div className="rounded-3xl p-8 bg-emerald-50/60 border border-emerald-200 shadow-sm space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
              THE CODUBE SOLUTION
            </span>
            <h2 className="text-2xl font-black text-slate-950">
              Bespoke Healthcare Streaming &amp; Assessment Engine
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Codube engineered a customized medical streaming platform integrated with Cloudflare Stream and global edge CDN nodes. Doctors stream 4K ultrasound loops smoothly on 4G mobile connections and receive verified QR certificates automatically.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-800 font-medium">
              <li>✓ Adaptive bitrate video streaming without quality loss</li>
              <li>✓ Instant automated certificate generation with tamper-proof QR codes</li>
              <li>✓ Real-time attendance logging and CME credit verification</li>
            </ul>
          </div>
        </div>

        {/* Features Breakdown */}
        <div className="space-y-8 mb-16 text-left">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
              PLATFORM CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Engineered For Modern Medical Education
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
            MedLearnings is a flagship in-house medical education platform engineered and maintained by Codube — supporting 5,000+ healthcare professionals with live clinical webinars, structured diagnostic curricula, and automated certification workflows.
          </p>
          <div className="text-xs font-bold text-emerald-400">
            — Flagship In-House Platform Engineered by Codube (<a href="https://medlearnings.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-emerald-300">medlearnings.com</a>)
          </div>
        </div>
      </div>

      <CtaBanner content={content} />
    </div>
  );
}
