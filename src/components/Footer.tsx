"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Linkedin,
  Instagram,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Calendar,
} from "lucide-react";
import CodubeLogo from "./CodubeLogo";
import { openBookingModal } from "./BookingModal";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
    }, 3000);
  };

  return (
    <footer className="relative bg-[#090D16] text-slate-300 border-t border-slate-800/80 pt-16 pb-12 overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-slate-800/80">
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="[&_span]:!text-white">
              <CodubeLogo size="md" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A product-grade software engineering and AI automation studio building sub-second web platforms, custom SaaS systems, and 24/7 WhatsApp AI receptionists worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book a Strategy Call</span>
              </button>

              <a
                href="https://www.linkedin.com/in/abhishek-jain96/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-200"
                aria-label="LinkedIn"
                title="Abhishek Jain LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/codube.ai/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-200"
                aria-label="Instagram"
                title="Codube Instagram @codube.ai"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Studio &amp; Work
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#ai-simulator" className="hover:text-emerald-400 transition-colors">
                  Interactive AI Demo
                </Link>
              </li>
              <li>
                <Link href="/#book-service" className="hover:text-emerald-400 transition-colors">
                  Book a Service
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-emerald-400 transition-colors">
                  Featured Work
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-emerald-400 transition-colors">
                  7-Day Process
                </Link>
              </li>
              <li>
                <Link href="/why-us" className="hover:text-emerald-400 transition-colors">
                  Why Codube
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities & Tools (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Capabilities &amp; Resources
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/services/web-development" className="hover:text-emerald-400 transition-colors">
                  High-Speed Web Platforms
                </Link>
              </li>
              <li>
                <Link href="/services/business-automation" className="hover:text-emerald-400 transition-colors">
                  24/7 WhatsApp AI Agents
                </Link>
              </li>
              <li>
                <Link href="/services/custom-software" className="hover:text-emerald-400 transition-colors">
                  Custom ERP &amp; Healthcare Suites
                </Link>
              </li>
              <li>
                <Link href="/services/saas-development" className="hover:text-emerald-400 transition-colors">
                  Multi-Tenant SaaS Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 text-emerald-400 font-semibold"
                >
                  <span>40 Free AI &amp; SEO Tools</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 font-mono text-[9px] font-black uppercase">
                    FREE
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/directory" className="hover:text-emerald-400 transition-colors">
                  Master HTML Sitemap
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Newsletter (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Engineering Desk
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Jaipur • Delhi NCR • Dubai • Global Remote</span>
              </div>
              <p>
                Email:{" "}
                <a href="mailto:hello@codube.com" className="text-emerald-400 hover:underline">
                  hello@codube.com
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/919672660338"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  +91 96726 60338
                </a>
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="pt-2 space-y-2">
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                Product &amp; AI Growth Notes
              </label>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold py-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed!</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="flex-1 min-w-0 bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CODUBE Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-emerald-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-emerald-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-emerald-400 transition-colors">
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
