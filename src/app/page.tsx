import React from "react";
import HeroSection from "@/components/HeroSection";
import MarqueeBanner from "@/components/MarqueeBanner";
import VisualBentoShowcase from "@/components/VisualBentoShowcase";
import WhatsAppSimulator from "@/components/WhatsAppSimulator";
import TrustGuaranteesSection from "@/components/TrustGuaranteesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServiceBookingSection from "@/components/ServiceBookingSection";
import ServicesSection from "@/components/ServicesSection";
import TechStackGrid from "@/components/TechStackGrid";
import FeaturedProjects from "@/components/FeaturedProjects";
import FounderSection from "@/components/FounderSection";
import ProcessFlow from "@/components/ProcessFlow";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import CtaBanner from "@/components/CtaBanner";
import { getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function HomePage() {
  const content = getSiteContent();

  return (
    <div className="relative">
      {/* 1. Editorial Hero with Interactive View Tabs & GSAP Reveal */}
      <HeroSection content={content} />

      {/* 2. Continuous Brand Strip */}
      <MarqueeBanner customItems={content?.general?.marqueeText} />

      {/* 3. Visual Bento & Interactive Industry Switcher */}
      <VisualBentoShowcase />

      {/* 4. Interactive Live WhatsApp AI Receptionist Simulator */}
      <WhatsAppSimulator />

      {/* 5. Service Booking Tracks (Zero Pricing, Direct Booking) */}
      <ServiceBookingSection />

      {/* 6. High-Trust Risk-Reversal Guarantees & Visual Agency Comparison */}
      <TrustGuaranteesSection />
      <WhyChooseUs content={content} />

      {/* 7. Featured Healthcare & SaaS Case Studies */}
      <FeaturedProjects content={content} />

      {/* 8. Continuous Looping Client Testimonials & Live Proof */}
      <TestimonialsSection content={content} />

      {/* 9. Visual Capabilities Grid */}
      <ServicesSection content={content} />

      {/* 10. Founder Spotlight & Tech Stack */}
      <FounderSection content={content} />
      <TechStackGrid content={content} />

      {/* 11. 7-Day Visual Sprint Pipeline */}
      <ProcessFlow content={content} showHeroGraphic={false} />

      {/* 12. Concise FAQ & Final Conversion CTA */}
      <FaqSection />
      <CtaBanner content={content} />
    </div>
  );
}
