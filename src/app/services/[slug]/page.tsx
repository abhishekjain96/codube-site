// app/services/[slug]/page.tsx
import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  getSeoPageData,
  getAllSeoSlugs,
  SEO_SERVICES,
  SEO_LOCATIONS,
  buildSeoSlug,
} from "@/data/seoData";
import WhatsAppSimulator from "@/components/WhatsAppSimulator";
import ComparisonVisualShowcase from "@/components/ComparisonVisualShowcase";
import BookServiceButton from "@/components/BookServiceButton";
import FaqAccordion from "@/components/FaqAccordion";
import TrustGuaranteesSection from "@/components/TrustGuaranteesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import {
  GsapReveal,
  GsapParallax,
  GsapStaggerGroup,
  GsapCounter,
} from "@/components/GsapAnimations";
import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
  Clock,
  Award,
  MapPin,
  HelpCircle,
  MessageCircle,
  ChevronRight,
  Bot,
  Database,
  Cpu,
  Check,
  Layers,
  Rocket,
  Lock,
} from "lucide-react";

const BASE = "https://codube.com";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const slugOf = (s: any): string => (typeof s === "string" ? s : s.slug);

export const dynamicParams = true;
export const revalidate = 86400; // 24 hours

export async function generateStaticParams() {
  const standalone = [
    "web-development",
    "business-automation",
    "custom-software",
    "saas-development",
    "ai-development",
    "mobile-app-development",
    ...SEO_SERVICES.map((s) => s.id),
  ];
  const all = await getAllSeoSlugs();
  const unique = Array.from(new Set([...standalone, ...all.map(slugOf)]));
  return unique.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getSeoPageData(slug);
  if (!data) return { robots: { index: false, follow: false } };

  const url = `${BASE}/services/${data.slug}`;

  return {
    metadataBase: new URL(BASE),
    title: { absolute: data.title },
    description: data.metaDescription,
    keywords: data.targetKeywords,
    alternates: { canonical: url },
    robots: {
      index: data.indexable,
      follow: true,
      googleBot: {
        index: data.indexable,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: data.title,
      description: data.metaDescription,
      url,
      siteName: "Codube",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: data.featureImage,
          width: 1200,
          height: 630,
          alt: data.featureImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.metaDescription,
      images: [data.featureImage],
    },
  };
}

export default async function SeoServiceLocationPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getSeoPageData(slug);
  if (!data) notFound();

  const { service, location, faqs } = data;

  const whatsappMessage = encodeURIComponent(
    `Hi Abhishek, I found Codube while searching for ${data.primaryKeyword}. I want to book a consultation and see a live demo.`
  );
  const whatsappUrl = `https://wa.me/919672660338?text=${whatsappMessage}`;
  const bookingLabel = `${service.shortName} (${location.city})`;
  const pageUrl = `${BASE}/services/${data.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE },
          { "@type": "ListItem", position: 2, name: "Services", item: `${BASE}/services` },
          {
            "@type": "ListItem",
            position: 3,
            name: `${service.shortName} in ${location.city}`,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${pageUrl}#professional-service`,
        name: `Codube — ${data.primaryKeyword}`,
        description: data.metaDescription,
        url: pageUrl,
        image: `${BASE}${data.featureImage}`,
        telephone: "+919672660338",
        priceRange: "$$",
        founder: {
          "@type": "Person",
          name: "Abhishek Jain",
          jobTitle: "Founder & Lead Software Architect",
        },
        areaServed: { "@type": "City", name: location.city },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: data.primaryKeyword,
        serviceType: service.name,
        description: data.metaDescription,
        url: pageUrl,
        provider: {
          "@type": "ProfessionalService",
          "@id": `${pageUrl}#professional-service`,
          name: "Codube",
          url: BASE,
          logo: `${BASE}/icon.png`,
          telephone: "+919672660338",
          founder: {
            "@type": "Person",
            name: "Abhishek Jain",
            jobTitle: "Founder & Lead Software Architect",
          },
        },
        areaServed: { "@type": "City", name: location.city },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  const relatedServices = SEO_SERVICES.filter((s) => s.id !== service.id).slice(0, 6);
  const nearbyLocations = SEO_LOCATIONS.filter(
    (l) => l.region === location.region && l.id !== location.id
  ).slice(0, 8);

  const secondaryIcons = [Bot, Database, Cpu, ShieldCheck];

  const sprintPhases = [
    {
      day: "Day 1",
      title: "Architecture & Conversion Audit",
      desc: "Map your customer journey, database schema, and automated booking workflows.",
      icon: Layers,
    },
    {
      day: "Day 2",
      title: "48-Hour Live Staging Preview",
      desc: "Review a deployed interactive preview tailored for your market on real devices.",
      icon: Sparkles,
    },
    {
      day: "Days 3–5",
      title: "Full-Stack & AI Agent Engineering",
      desc: "Ship clean TypeScript, Next.js edge routes, and trained WhatsApp / CRM automations.",
      icon: Cpu,
    },
    {
      day: "Day 7",
      title: "Launch, GitHub IP & Team Handover",
      desc: "Go live with 99+ Core Web Vitals, full code transfer, and 30-day active warranty.",
      icon: Rocket,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="min-h-screen bg-slate-50/40 pt-24 pb-20 overflow-x-hidden">
        {/* HERO SECTION */}
        <section className="relative pt-4 pb-16 px-4 sm:px-6 border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50/70 to-white">
          <div
            className="absolute inset-x-0 top-0 h-[420px] pointer-events-none opacity-60"
            style={{
              background:
                "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(16, 185, 129, 0.12), transparent 70%)",
            }}
          />

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-8"
            >
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/services" className="hover:text-slate-900 transition-colors">
                Services
              </Link>
              <span>/</span>
              <span className="text-emerald-700 font-semibold truncate max-w-[260px] sm:max-w-none">
                {service.shortName} in {location.city}
              </span>
            </nav>

            {/* Split Editorial Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy & Conversion Controls */}
              <div className="lg:col-span-6 space-y-6 text-left min-w-0">
                <GsapReveal y={16}>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono font-bold text-emerald-700">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {location.city}, {location.country} • {location.localHubName}
                    </span>
                  </div>
                </GsapReveal>

                <GsapReveal y={20} delay={0.05}>
                  <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950 leading-[1.08]">
                    {data.h1}
                  </h1>
                </GsapReveal>

                <GsapReveal y={20} delay={0.1}>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
                    {data.subheadline}
                  </p>
                </GsapReveal>

                <GsapReveal y={20} delay={0.14}>
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                      {data.localTrustNote}
                    </p>
                  </div>
                </GsapReveal>

                {/* Key Credibility Chips */}
                <GsapReveal y={16} delay={0.18}>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold text-slate-800 truncate">
                        {service.deliveryDays} Launch
                      </span>
                    </div>
                    <div className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold text-slate-800 truncate">
                        1st-Rank Architect
                      </span>
                    </div>
                    <div className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-2">
                      <Lock className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold text-slate-800 truncate">
                        100% GitHub IP
                      </span>
                    </div>
                  </div>
                </GsapReveal>

                {/* Primary & Secondary CTAs */}
                <GsapReveal y={16} delay={0.22}>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                    <BookServiceButton
                      service={bookingLabel}
                      contextNote={`SEO Landing Page: ${data.primaryKeyword}`}
                      label={`Book Service in ${location.city}`}
                      className="w-full sm:w-auto px-7 py-4 rounded-full text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 hover:-translate-y-0.5 transition-all active:scale-95 inline-flex items-center justify-center gap-2"
                    />
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-4 rounded-full text-sm font-bold text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs transition-all active:scale-95 inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      <span>WhatsApp Strategy Chat</span>
                    </a>
                  </div>
                </GsapReveal>
              </div>

              {/* Right Interactive Visual Bento Showcase */}
              <div className="lg:col-span-6 min-w-0">
                <GsapParallax speed={-18}>
                  <div className="space-y-3.5">
                    {/* Primary Visual Frame */}
                    <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl group">
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={data.featureImage}
                          alt={data.featureImageAlt}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 580px"
                          quality={82}
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                      {/* Floating Top-Right Telemetry Pill */}
                      <div className="absolute top-3.5 right-3.5 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-emerald-500/40 text-[11px] font-mono font-bold text-emerald-400 flex items-center gap-1.5 shadow-lg">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>LIVE EDGE DEPLOYMENT</span>
                      </div>

                      {/* Bottom Studio Caption */}
                      <div className="absolute bottom-3.5 inset-x-3.5 p-3.5 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                            Custom Built for {location.city}
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-white truncate">
                            {data.primaryKeyword}
                          </div>
                        </div>
                        <div className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
                          99+ Vitals
                        </div>
                      </div>
                    </div>

                    {/* Dual Mini Visual Bento Cards */}
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm group">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                          <Image
                            src="/images/redesign/bento-mobile-responsive.jpg"
                            alt={`Responsive mobile and desktop UI engineering in ${location.city}`}
                            fill
                            sizes="(max-width: 1024px) 50vw, 290px"
                            quality={80}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-2.5 sm:p-3 flex items-center justify-between gap-2 bg-white">
                          <span className="text-[11px] sm:text-xs font-bold text-slate-900 truncate">
                            100% Mobile Fluid UI
                          </span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        </div>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 shadow-sm group">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                          <Image
                            src="/images/redesign/bento-speed-vitals.jpg"
                            alt="Sub-second website performance and Core Web Vitals telemetry"
                            fill
                            sizes="(max-width: 1024px) 50vw, 290px"
                            quality={80}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-2.5 sm:p-3 flex items-center justify-between gap-2 bg-slate-950 text-white">
                          <span className="text-[11px] sm:text-xs font-bold text-white truncate">
                            0.2s Edge Architecture
                          </span>
                          <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        </div>
                      </div>
                    </div>
                  </div>
                </GsapParallax>
              </div>
            </div>
          </div>
        </section>

        {/* OBSIDIAN SPEED & TRUST METRICS STRIP */}
        <section className="bg-slate-950 border-b border-slate-800 py-8 px-4 sm:px-6 text-white">
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/90">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
                <GsapCounter end={48} suffix=" Hr" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-white mt-1">
                Live Staging URL
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Inspect your build before launch
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/90">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
                <GsapCounter end={2} prefix="< " suffix=" Sec" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-white mt-1">
                24/7 AI Lead Capture
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Instant reply &amp; booking qualification
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/90">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
                <GsapCounter end={100} suffix="%" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-white mt-1">
                Full GitHub Ownership
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Zero lock-in or proprietary traps
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/90">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
                <GsapCounter end={30} suffix=" Days" />
              </div>
              <div className="text-xs sm:text-sm font-bold text-white mt-1">
                Zero-Bug Warranty
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Post-launch fixes included free
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* STRATEGIC CAPABILITIES BENTO */}
          <section className="py-16 border-b border-slate-200 text-left">
            <GsapReveal>
              <div className="space-y-3 mb-10 max-w-3xl">
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                  STRATEGIC CAPABILITIES
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  Comprehensive {service.name} Solutions in {location.city}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Built cleanly for speed, conversion, and automated customer capture across {location.city}.
                </p>
              </div>
            </GsapReveal>

            <GsapStaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.secondaryKeywords.map((secKeyword, idx) => {
                const IconComponent = secondaryIcons[idx % secondaryIcons.length];
                return (
                  <div
                    key={idx}
                    data-gsap-card
                    className="relative p-7 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-emerald-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
                  >
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-105 transition-all">
                          <IconComponent className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">
                          PILLAR 0{idx + 1}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-950 mb-2.5 leading-snug">
                        {secKeyword}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        Engineered with sub-second response speed, modern database indexing, and 100% full source code ownership for high-growth teams in {location.city}.
                      </p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-bold text-emerald-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        Verified Turnkey System
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 uppercase">
                        Production Ready
                      </span>
                    </div>
                  </div>
                );
              })}
            </GsapStaggerGroup>
          </section>

          {/* INTERACTIVE WHATSAPP AI DEMO (SHOWN ON EVERY SEO LANDING PAGE) */}
          <section className="py-16 border-b border-slate-200 text-left">
            <GsapReveal>
              <div className="space-y-3 mb-8 max-w-3xl">
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                  LIVE INTERACTIVE DEMO
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  Test Our 24/7 AI Lead Booking Agent Live
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Click prompts below to see how your prospective clients in {location.city} get instant answers and confirmed consultations in under 2 seconds.
                </p>
              </div>
            </GsapReveal>

            <GsapReveal delay={0.1}>
              <WhatsAppSimulator embedded cityName={location.city} />
            </GsapReveal>
          </section>

          {/* VISUAL COMPARISON MATRIX: CODUBE VS TYPICAL AGENCY */}
          <section className="py-16 border-b border-slate-200 text-left">
            <GsapReveal>
              <div className="space-y-3 mb-10 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>MARKET ADVANTAGE IN {location.city.toUpperCase()}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  Why {location.city} Leaders Switch From Traditional Agencies to Codube
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {location.businessContext} Instead of waiting months for slow templates, launch custom software in <strong>{service.deliveryDays}</strong>.
                </p>
              </div>
            </GsapReveal>

            <ComparisonVisualShowcase cityName={location.city} />
          </section>

          {/* VISUAL 7-DAY EXECUTION ROADMAP */}
          <section className="py-16 border-b border-slate-200 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-5">
                <GsapReveal>
                  <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                    7-DAY EXECUTION SPRINT
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight mt-3">
                    From Strategy Call to Live System in {service.deliveryDays}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                    Transparent daily milestones. See your real product working on a live staging link within 48 hours.
                  </p>
                </GsapReveal>

                <GsapParallax speed={-10}>
                  <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-950 h-56 sm:h-64">
                    <Image
                      src="/images/redesign/process-sprint-visual.jpg"
                      alt={`Rapid software engineering sprint workflow for ${location.city} businesses`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      quality={82}
                      className="object-cover"
                    />
                  </div>
                </GsapParallax>
              </div>

              <div className="lg:col-span-7">
                <GsapStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sprintPhases.map((phase) => {
                    const Icon = phase.icon;
                    return (
                      <div
                        key={phase.day}
                        data-gsap-card
                        className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-500/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-1 rounded-full bg-slate-950 text-emerald-400 text-[11px] font-mono font-bold">
                            {phase.day}
                          </span>
                          <Icon className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-black text-slate-950">
                          {phase.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {phase.desc}
                        </p>
                      </div>
                    );
                  })}
                </GsapStaggerGroup>
              </div>
            </div>
          </section>

          {/* ENGINEERING SPECIFICATIONS */}
          <section className="py-16 border-b border-slate-200 text-left">
            <GsapReveal>
              <div className="space-y-3 mb-10">
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                  ENGINEERING SPECIFICATIONS
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  What We Engineer For Your Business in {location.city}
                </h2>
              </div>
            </GsapReveal>

            <GsapStaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.features.map((feat, idx) => (
                <div
                  key={idx}
                  data-gsap-card
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-500/50 hover:shadow-md transition-all flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{feat}</h3>
                </div>
              ))}
            </GsapStaggerGroup>
          </section>

          {/* TURNKEY SERVICE BOOKING CARD (ZERO PRICING) */}
          <section className="py-16 border-b border-slate-200 text-left">
            <GsapReveal>
              <div className="rounded-3xl p-6 sm:p-10 bg-white border-2 border-emerald-500 shadow-xl ring-4 ring-emerald-50 relative overflow-hidden">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest block mb-1.5">
                      TURNKEY IMPLEMENTATION TRACK
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                      Book {data.primaryKeyword}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
                      Custom scoped to your operations • {service.deliveryDays} delivery • 100% Full GitHub IP ownership
                    </p>
                  </div>
                  <div className="text-left lg:text-right shrink-0 px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                    <span className="text-[10px] font-mono text-emerald-800 uppercase tracking-wider block font-bold">
                      Target Turnaround
                    </span>
                    <div className="text-xl sm:text-2xl font-black tracking-tight text-emerald-700">
                      {service.deliveryDays}
                    </div>
                  </div>
                </div>

                <div className="py-6 space-y-3">
                  <span className="text-xs font-mono font-semibold text-slate-700 uppercase tracking-wider block mb-2">
                    Included when you book this turnkey implementation:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {service.deliverables.map((del, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                        <Zap className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                        <span>{del}</span>
                      </li>
                    ))}
                    <li className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>100% Full GitHub Source Code Ownership</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>30-Day Post-Launch Warranty &amp; Staff Training</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <BookServiceButton
                    service={bookingLabel}
                    contextNote={`Turnkey Booking Card: ${data.primaryKeyword}`}
                    label={`Book Service for ${location.city}`}
                    className="w-full sm:w-auto px-8 py-4 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 active:scale-95"
                  />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-4 rounded-full text-xs sm:text-sm font-semibold bg-slate-950 text-white hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-sm active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>WhatsApp Strategy Call</span>
                  </a>
                </div>
              </div>
            </GsapReveal>
          </section>
        </div>

        {/* CLIENT PROOF MARQUEE & TRUST GUARANTEES */}
        <TestimonialsSection />
        <TrustGuaranteesSection />

        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* INTERACTIVE FAQ ACCORDION */}
          <section className="py-16 border-b border-slate-200 text-left">
            <GsapReveal>
              <div className="space-y-3 mb-8">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  <HelpCircle className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>FREQUENTLY ASKED QUESTIONS</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                  Questions About {data.primaryKeyword}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Everything you need to know about deliverables, timeline, ownership, and technical execution.
                </p>
              </div>
            </GsapReveal>

            <FaqAccordion faqs={faqs} />
          </section>

          {/* INTERNAL LINKING MESH (HUB & SPOKE SILO) */}
          <section className="py-14 text-left space-y-8 border-b border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                Related Technology &amp; AI Solutions in {location.city}
              </h2>
              <Link
                href="/directory"
                className="text-xs font-mono font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
              >
                <span>View Full Sitemap Directory</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {relatedServices.map((s) => (
                <Link
                  key={s.id}
                  href={`/services/${buildSeoSlug(s.id, location.id)}`}
                  className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-slate-500 block mb-1">
                    {location.city} • {s.category.toUpperCase()}
                  </span>
                  <span className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
                    {s.name} in {location.city}
                  </span>
                </Link>
              ))}
            </div>

            {nearbyLocations.length > 0 && (
              <div className="pt-4 space-y-3">
                <h3 className="text-xs font-mono font-bold text-slate-700 uppercase tracking-widest">
                  Nearby Cities for {service.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {nearbyLocations.map((c) => (
                    <Link
                      key={c.id}
                      href={`/services/${buildSeoSlug(service.id, c.id)}`}
                      className="group px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-emerald-600 hover:text-white border border-slate-200 text-xs text-slate-700 transition-all font-semibold flex items-center gap-1.5"
                    >
                      <MapPin className="w-3 h-3 text-emerald-600 group-hover:text-white" aria-hidden="true" />
                      <span>{service.shortName} in {c.city}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* BOTTOM OBSIDIAN CONVERSION CARD */}
          <div className="mt-10 rounded-3xl p-8 sm:p-12 bg-slate-950 text-white border border-slate-800 text-center space-y-5 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-400">
                READY TO LAUNCH IN {service.deliveryDays.toUpperCase()}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Ready to Upgrade Your Business in {location.city}?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
                Get a conversion-engineered digital platform and 24/7 AI receptionist built specifically for your operations — backed by our 48-hour live staging guarantee.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <BookServiceButton
                  service={bookingLabel}
                  contextNote={`Bottom Obsidian CTA: ${data.primaryKeyword}`}
                  label={`Book Service for ${location.city}`}
                  className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg transition-all active:scale-95 inline-flex items-center justify-center gap-2"
                />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold bg-white/10 text-white hover:bg-white/20 border border-white/15 transition-all active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-current text-emerald-400" aria-hidden="true" />
                  <span>WhatsApp Abhishek</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
