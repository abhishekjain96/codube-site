import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service — Codube",
  description:
    "Terms of engagement, milestone delivery standards, 100% IP ownership transfer, and post-launch warranty at Codube.",
  alternates: {
    canonical: "https://www.codube.com/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 bg-gradient-to-b from-white via-slate-50 to-white min-h-screen text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-left">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            <span>ENGAGEMENT TERMS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Clear, transparent engagement terms designed around milestone accountability and 100% client code ownership.
          </p>
        </div>

        <div className="rounded-3xl p-6 sm:p-10 bg-white border border-slate-200 shadow-sm space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-950">
              1. Service Booking &amp; Milestone Sprints
            </h2>
            <p>
              All software, web platform, and AI automation engagements are scoped collaboratively during discovery calls and delivered in transparent milestone sprints with live staging previews.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-950 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>2. 100% Source Code &amp; IP Ownership</span>
            </h2>
            <p>
              Upon project completion, Codube transfers full GitHub repository ownership, deployment configurations, and intellectual property rights directly to the client with zero proprietary vendor lock-in.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-950">
              3. Post-Launch Warranty &amp; Support
            </h2>
            <p>
              Every production build includes 30 days of complimentary post-deployment warranty, bug-fixing support, and team handover training. Optional ongoing cloud/AI monitoring is available upon request.
            </p>
          </section>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Need a custom Statement of Work (SOW) or NDA?{" "}
              <a href="mailto:hello@codube.com" className="text-emerald-700 font-semibold hover:underline">
                hello@codube.com
              </a>
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-slate-950 text-white hover:bg-emerald-600 transition-colors"
            >
              <span>Book a Discovery Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
