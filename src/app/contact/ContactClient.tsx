"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Send,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Phone,
  Calendar,
  Video,
  ShieldCheck,
} from "lucide-react";

const servicesOptions = [
  "Complete Business Growth System (Web + AI)",
  "24/7 WhatsApp AI Receptionist & Automation",
  "Conversion-Engineered Next.js Website",
  "Healthcare & Clinic Booking Suite",
  "Custom SaaS, ERP & CRM Architecture",
  "AI Agents & Enterprise RAG Pipeline",
  "Other Technical Consultation",
];

const timelineOptions = [
  "Urgent — 7-Day Launch Sprint",
  "Standard — 2 to 4 Weeks",
  "Enterprise — Custom Roadmap",
];

const meetingModes = [
  { id: "WhatsApp Chat / Call", label: "WhatsApp", icon: MessageCircle },
  { id: "Google Meet Video Call", label: "Google Meet", icon: Video },
  { id: "Direct Phone Call", label: "Phone Call", icon: Phone },
];

function ContactBookingForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: servicesOptions[0],
    timeline: timelineOptions[0],
    meetingMode: meetingModes[0].id,
    message: "",
  });

  useEffect(() => {
    if (initialServiceParam) {
      setFormData((prev) => ({
        ...prev,
        service: servicesOptions.includes(initialServiceParam)
          ? initialServiceParam
          : initialServiceParam,
      }));
    }
  }, [initialServiceParam]);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [emailStatus, setEmailStatus] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to book service consultation");
      }

      setSubmitted(true);
      setEmailStatus(
        data.emailSent
          ? `Delivered to ${data.recipient || "hello@codube.com"}`
          : "Saved to Direct Priority Inbox"
      );

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10B981", "#059669", "#0F172A"],
      });
    } catch (err: any) {
      setErrorMsg(
        err.message || "An unexpected error occurred. Please message us directly via WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/919672660338?text=${encodeURIComponent(
    `Hi Abhishek, I just booked a service consultation on Codube!\nName: ${formData.name || "Prospect"}\nService: ${formData.service}\nTimeline: ${formData.timeline}\nPreferred Mode: ${formData.meetingMode}\nProject Brief: ${formData.message || "Let's discuss my project."}`
  )}`;

  return (
    <div className="relative pt-28 pb-24 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white min-h-screen text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest uppercase">
              BOOK YOUR SERVICE &amp; STRATEGY CALL
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
            Let&apos;s Architect Your{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Growth System.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Reserve a 15-minute discovery session directly with Lead Architect Abhishek Jain. We review every booking personally and respond with an actionable blueprint in under 2 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
          {/* Left Column: Studio Visual + Direct Desk */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white p-2 shadow-md">
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900">
                <Image
                  src="/images/redesign/about-studio-banner.jpg"
                  alt="Codube Engineering Studio Desk"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-mono font-bold uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-pulse" />
                    Accepting New Sprints
                  </div>
                  <div className="text-sm font-bold">
                    Direct Founder-Led Engineering • Zero Middlemen
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl font-black text-slate-950">
                  Instant Booking Channels
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Prefer chatting right away? Reach our engineering desk directly on WhatsApp.
                </p>
              </div>

              <a
                href="https://wa.me/919672660338?text=Hi%20Abhishek%2C%20I%20would%20like%20to%20book%20a%20service%20with%20Codube."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 hover:border-emerald-600 group transition-all duration-300 shadow-2xs"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-600 group-hover:bg-white flex items-center justify-center text-white group-hover:text-emerald-600 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-950 group-hover:text-white">
                      WhatsApp Strategy Desk
                    </div>
                    <div className="text-xs font-mono text-emerald-700 group-hover:text-emerald-50">
                      +91 96726 60338 • Instant Reply
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-700 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </a>

              <div className="space-y-4 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-center gap-3.5 text-slate-700">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-emerald-600 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Email
                    </div>
                    <a
                      href="mailto:hello@codube.com"
                      className="font-bold text-slate-900 hover:text-emerald-600 transition-colors"
                    >
                      hello@codube.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-slate-700">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-emerald-600 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Global Hubs
                    </div>
                    <div className="font-bold text-slate-900">
                      Jaipur • Delhi NCR • Dubai • Global Remote
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-slate-700">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-emerald-600 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Ownership Guarantee
                    </div>
                    <div className="font-bold text-slate-900">
                      100% GitHub Source Code &amp; Mutual NDA
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Service Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl p-6 sm:p-10 bg-white border border-slate-200 shadow-lg relative overflow-hidden">
              {submitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                      Service Consultation Booked!
                    </h2>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, <strong className="text-slate-900">{formData.name}</strong>. Your booking for{" "}
                      <strong className="text-emerald-700">{formData.service}</strong> has been logged ({emailStatus}).
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#25D366] text-white hover:bg-[#1ebd5a] shadow-md transition-all"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Confirm Instantly on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          service: servicesOptions[0],
                          timeline: timelineOptions[0],
                          meetingMode: meetingModes[0].id,
                          message: "",
                        });
                      }}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      Book Another Service
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1 pb-4 border-b border-slate-100">
                    <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                      Book Your Service Track
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Select the capability you want to launch and tell us about your business goals.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-xs sm:text-sm text-red-700">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Your Name <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Aarav Sharma"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Email Address <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Phone / WhatsApp <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Target Launch Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none transition-all"
                      >
                        {timelineOptions.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Service You Want to Book
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none transition-all"
                    >
                      {!servicesOptions.includes(formData.service) && (
                        <option value={formData.service}>{formData.service}</option>
                      )}
                      {servicesOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Preferred Consultation Mode
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {meetingModes.map((mode) => {
                        const Icon = mode.icon;
                        const active = formData.meetingMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, meetingMode: mode.id })}
                            className={`py-3 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                              active
                                ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                                : "bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span>{mode.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700 block">
                      Project Scope &amp; Goals <span className="text-emerald-600">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your business, target customers, and what workflows or pages you want us to engineer..."
                      className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl text-sm font-bold bg-slate-950 hover:bg-emerald-600 text-white shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Reserving Your Consultation...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Book Strategy Call &amp; Service Slot</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 text-center text-sm text-slate-500">
          Loading booking scheduler...
        </div>
      }
    >
      <ContactBookingForm />
    </Suspense>
  );
}
