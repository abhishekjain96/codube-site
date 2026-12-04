import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock, FileCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — Codube",
  description:
    "How Codube protects client privacy, intellectual property, NDA confidentiality, and data security across all engineering engagements.",
  alternates: {
    canonical: "https://www.codube.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 bg-gradient-to-b from-white via-slate-50 to-white min-h-screen text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-left">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>TRUST &amp; DATA GOVERNANCE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            At Codube Technologies, client confidentiality, data privacy, and intellectual property protection come first.
          </p>
        </div>

        <div className="rounded-3xl p-6 sm:p-10 bg-white border border-slate-200 shadow-sm space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-950 flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>1. Information We Collect</span>
            </h2>
            <p>
              We only collect information voluntarily submitted by you via our service booking forms, emails, or discovery calls—such as your name, email address, phone/WhatsApp number, and project requirements—solely to evaluate and deliver your requested software or AI automation service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-950 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-600" />
              <span>2. Non-Disclosure &amp; 100% IP Protection</span>
            </h2>
            <p>
              We execute mutual Non-Disclosure Agreements (NDAs) prior to reviewing proprietary architectures, clinical workflows, or product wireframes. All source code, GitHub repositories, databases, and intellectual property engineered under client agreements belong 100% to the client.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-950">
              3. Third-Party Sharing &amp; AI Privacy
            </h2>
            <p>
              We never sell, rent, or distribute your contact data or proprietary business documents. Custom AI and RAG integrations are architected with strict data isolation so your private knowledge base is never used to train public language models.
            </p>
          </section>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Questions regarding data privacy? Email{" "}
              <a href="mailto:hello@codube.com" className="text-emerald-700 font-semibold hover:underline">
                hello@codube.com
              </a>
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-slate-950 text-white hover:bg-emerald-600 transition-colors"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
