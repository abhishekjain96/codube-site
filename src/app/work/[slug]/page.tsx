import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import BookServiceButton from "@/components/BookServiceButton";
import { GsapReveal, GsapParallax } from "@/components/GsapAnimations";
import { getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

const BASE = "https://codube.com";

interface ProjectDetailProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const content = getSiteContent();
  const project = content?.projects?.find(
    (p: any) => p.id === params.slug || p.slug === params.slug
  );

  if (!project) {
    return {
      title: "Case Study — CODUBE Portfolio",
      robots: { index: false, follow: false },
    };
  }

  const title = `${project.name || project.title} Case Study — CODUBE`;
  const description = project.description || project.tagline;
  const pageUrl = `${BASE}/work/${params.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "CODUBE",
      type: "article",
      images: [
        {
          url: project.image || "/images/scantaker-mockup.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}

export default function DynamicProjectPage({ params }: ProjectDetailProps) {
  const content = getSiteContent();
  const project = content?.projects?.find(
    (p: any) => p.id === params.slug || p.slug === params.slug
  );

  if (!project) {
    notFound();
  }

  const title = project.name || project.title || "Project Case Study";
  const badge = project.badge || "FEATURED PROJECT";
  const status = project.status || "Live Product";
  const tagline = project.tagline || "";
  const description = project.description || "";
  const image = project.image || "/images/scantaker-mockup.png";
  const liveUrl = project.liveUrl || "#";
  const tags = Array.isArray(project.tags)
    ? project.tags
    : typeof project.tags === "string"
    ? project.tags.split(",").map((s: string) => s.trim())
    : [];

  const results = Array.isArray(project.results)
    ? project.results.map((r: any) => (typeof r === "string" ? r : r.title || r.label))
    : ["High performance architecture", "Production grade delivery"];

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 overflow-x-clip relative">
      {/* Top Breadcrumb & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-emerald-600 transition-colors py-2 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to All Work</span>
        </Link>
      </div>

      {/* Case Study Hero */}
      <section className="relative pb-16 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-[radial-gradient(circle,rgba(16,185,129,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <GsapReveal>
            <div className="max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-bold tracking-wider text-emerald-700">
                  {badge}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {status}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
                {title}
              </h1>

              {tagline && (
                <p className="text-xl sm:text-2xl font-semibold text-slate-800">
                  {tagline}
                </p>
              )}

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                {description}
              </p>

              {/* Quick Action Links */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <BookServiceButton
                  service={`Build Similar System (${title})`}
                  contextNote={`Case Study: ${title}`}
                  label="Book Similar System"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md transition-all active:scale-95"
                />
                {liveUrl && liveUrl !== "#" && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-2xs transition-all"
                  >
                    <span>Visit Live Platform</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                )}
              </div>
            </div>
          </GsapReveal>

          {/* Featured Device Mockup */}
          <GsapParallax speed={-12}>
            <div className="mt-12 rounded-3xl overflow-hidden border border-slate-200 bg-white p-3 sm:p-6 shadow-xl relative">
              <Image
                src={image}
                alt={`${title} Interface`}
                width={1280}
                height={780}
                sizes="(max-width: 1024px) 100vw, 1200px"
                quality={82}
                priority
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </GsapParallax>

          {/* Key Deliverables & Tags */}
          {tags.length > 0 && (
            <div className="mt-12">
              <h3 className="text-sm font-mono uppercase tracking-widest text-slate-500 mb-4">
                Architecture &amp; Modules
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {tags.map((tag: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Results Summary Bar */}
          {results.length > 0 && (
            <div className="mt-12 rounded-2xl p-6 sm:p-8 bg-emerald-50/60 border border-emerald-200">
              <h3 className="text-sm font-mono uppercase tracking-widest text-emerald-800 mb-6 font-bold">
                Measurable Impact &amp; Production Results
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {results.map((res: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white border border-emerald-100 shadow-2xs"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-sm font-semibold text-slate-900">{res}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <CtaBanner content={content} />
    </div>
  );
}
