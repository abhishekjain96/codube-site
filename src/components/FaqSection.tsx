"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";

const faqs = [
  {
    q: "How fast can Codube launch our website or WhatsApp AI agent?",
    a: "Our 24/7 WhatsApp AI Receptionist Sprint launches in 3 days, and our Complete Digital Growth System (Next.js website + WhatsApp AI booking bot) launches turnkey in 7 days guaranteed. Custom SaaS and multi-branch platforms typically ship in 2 to 4 weeks with weekly staging previews.",
  },
  {
    q: "Who leads the engineering and architecture of our project?",
    a: "Founder Abhishek Jain (1st Rank National Hackathon Winner) personally architects every system and reviews every line of code. You get direct WhatsApp and video-call access to founder-level engineering leadership from day one.",
  },
  {
    q: "Do we get 100% full source code and intellectual property ownership?",
    a: "Yes, 100%. All GitHub source repositories, database schemas, cloud infrastructure, and intellectual property belong entirely to you upon delivery under a mutual commercial agreement and NDA.",
  },
  {
    q: "How does the 24/7 WhatsApp AI Receptionist actually work?",
    a: "We configure the official Meta WhatsApp Cloud API under your business name and train the AI on your exact services, schedules, locations, and FAQs. It replies to incoming inquiries in under 2 seconds and confirms appointments directly into Google Sheets, Calendar, or your CRM.",
  },
  {
    q: "Are there any mandatory monthly retainers or vendor lock-in?",
    a: "Never. Unlike traditional agencies that trap businesses in endless retainers and proprietary CMS lock-in, you own the entire platform outright. Optional ongoing cloud & AI monitoring is available only if you want hands-off support.",
  },
  {
    q: "How do we get started and book a service?",
    a: "Click any 'Book a Service' button on this site to reserve a 15-minute technical discovery call, or message us directly on WhatsApp. We review your workflow bottlenecks and send a clear implementation roadmap within 2 hours.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-slate-50" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <Reveal className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-xs font-mono font-bold text-emerald-700 tracking-wide uppercase">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
            Got Questions? We&apos;ve Got{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Direct Answers.
            </span>
          </h2>
        </Reveal>

        <div className="space-y-3.5 text-left">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-white border-emerald-500 shadow-md ring-2 ring-emerald-50"
                    : "bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "bg-emerald-600 text-white rotate-180 shadow-sm"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
