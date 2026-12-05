"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { GsapReveal } from "./GsapAnimations";
import { openBookingModal } from "./BookingModal";
import {
  MessageCircle,
  Send,
  Sparkles,
  Bot,
  RotateCcw,
  CheckCheck,
  Stethoscope,
  Building2,
  Smile,
  Paperclip,
  ArrowRight,
  ChevronLeft,
  CalendarCheck,
  Zap,
  ShieldCheck,
  Calendar,
  Activity,
} from "lucide-react";

type PersonaKey = "clinic" | "realestate";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
}

interface WhatsAppSimulatorProps {
  embedded?: boolean;
  cityName?: string;
}

const personaConfigs = {
  clinic: {
    name: "Dr. Joy Clinic Network",
    subtitle: "Verified Healthcare AI • Instant Booking",
    avatarIcon: "🏥",
    visualImage: "/images/redesign/industry-clinic-visual.jpg",
    visualLabel: "Healthcare Patient Booking Suite",
    metrics: [
      { value: "1.4s", label: "Avg AI Reply" },
      { value: "3.2x", label: "More OPD Bookings" },
      { value: "24/7", label: "Zero Missed Calls" },
    ],
    initialGreeting:
      "Hello! Welcome to Dr. Joy Medical Clinic. 🏥✨\n\nI am your 24/7 AI Receptionist. Tap below to check doctor availability, clinic hours, or lock an instant priority slot.",
    quickReplies: [
      "📅 Book Appointment Today",
      "⏰ Clinic Hours & Slots",
      "📍 Send Clinic Location",
      "🩺 Specialists On Duty",
    ],
    responses: {
      "📅 Book Appointment Today":
        "✅ Instant Slot Check Complete! Dr. Rajesh Sharma has 2 open slots today:\n\n1️⃣ 04:30 PM (Evening Priority)\n2️⃣ 06:45 PM (Evening Priority)\n\nReply with slot 1 or 2 to lock your confirmed calendar pass automatically.",
      "⏰ Clinic Hours & Slots":
        "🕒 OPD Schedule:\n• Mon – Fri: 09:00 AM – 07:30 PM\n• Saturday: 10:00 AM – 04:00 PM\n• Instant digital check-in included.\n\nShall I reserve today's next available slot?",
      "📍 Send Clinic Location":
        "📍 Healthcare Plaza, Suite 402 — Main Medical District.\n🗺️ Live GPS pin + complimentary patient valet parking enabled.\n\nWant me to confirm an arrival slot?",
      "🩺 Specialists On Duty":
        "👨‍⚕️ Specialists available right now:\n1. Dr. Rajesh Sharma — General Physician\n2. Dr. Sarah Miller — Dental & Implantology\n3. Dr. Ankit Jain — Orthopedics\n\nTap a specialty to book instantly.",
      default:
        "Got it! I have logged your clinical inquiry in the clinic CRM and notified the front desk. Would you like an instant appointment confirmation?",
    },
  },
  realestate: {
    name: "Skyline Luxury Residences",
    subtitle: "Verified Sales AI • VIP Site Visits",
    avatarIcon: "🏢",
    visualImage: "/images/redesign/industry-realestate-visual.jpg",
    visualLabel: "Real Estate Lead Qualification Engine",
    metrics: [
      { value: "1.2s", label: "Lead Capture" },
      { value: "24/7", label: "Auto Tour Booking" },
      { value: "100%", label: "CRM Auto-Sync" },
    ],
    initialGreeting:
      "Welcome to Skyline Luxury Residences. 🏢✨\n\nI qualify buyer inquiries & book VIP private tours 24/7 in under 2 seconds. Choose an action below to test live.",
    quickReplies: [
      "📑 Request Brochure & Floor Plans",
      "🏡 Book VIP Weekend Tour",
      "🔑 Available Residence Layouts",
      "🏦 Financing & Concierge Call",
    ],
    responses: {
      "📑 Request Brochure & Floor Plans":
        "📑 Instant Digital Kit Dispatched!\n\n• 2BR Skyline Residences (1,280 sq.ft)\n• 3BR Panoramic Corner Suites (1,820 sq.ft)\n• 4BR Private Terrace Penthouses\n\nShall I reserve a private sample-suite tour?",
      "🏡 Book VIP Weekend Tour":
        "🎉 VIP Tour Slot Reserved!\n\n📅 Saturday / Sunday\n⏰ 11:30 AM or 04:30 PM\n📍 Skyline Experience Center\n\nOur Senior Director has your private tour calendar pass ready.",
      "🔑 Available Residence Layouts":
        "📐 Smart Residence Highlights:\n• Floor-to-ceiling skyline glazing\n• Italian modular kitchen & smart climate\n• Rooftop infinity pool & 24/7 concierge\n\nBook a guided walk-through in 1 click?",
      "🏦 Financing & Concierge Call":
        "🏦 Custom Ownership Options:\n• Pre-approved tier-1 partner banks\n• Construction-linked milestone schedule\n• Zero brokerage — direct developer desk\n\nWant our wealth advisor to call you?",
      default:
        "Qualified & synced to Sales CRM! Our senior advisor has your exact preferences. Shall I lock in a private property tour time?",
    },
  },
};

export default function WhatsAppSimulator({
  embedded = false,
  cityName,
}: WhatsAppSimulatorProps) {
  const [activePersona, setActivePersona] = useState<PersonaKey>("clinic");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [lastLatency, setLastLatency] = useState("1.4s");
  const [crmEvent, setCrmEvent] = useState(
    "Awaiting live test click • CRM standby"
  );
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const config = personaConfigs[activePersona];

  function getCurrentTime() {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  useEffect(() => {
    setIsTyping(false);
    setCrmEvent(
      activePersona === "clinic"
        ? "Patient Intake Agent Ready • Calendar Connected"
        : "Buyer Qualification Bot Ready • CRM Connected"
    );
    setMessages([
      {
        id: "m0",
        sender: "bot",
        text: config.initialGreeting,
        time: getCurrentTime(),
      },
    ]);
  }, [activePersona, config.initialGreeting]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: textToSend,
      time: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);
    setCrmEvent("Processing intent via Private RAG pipeline...");

    setTimeout(() => {
      const botResponseText =
        config.responses[textToSend as keyof typeof config.responses] ||
        config.responses.default;

      const botMsg: Message = {
        id: `b-${Date.now()}`,
        sender: "bot",
        text: botResponseText,
        time: getCurrentTime(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      setLastLatency(`${(1.1 + Math.random() * 0.6).toFixed(1)}s`);
      setCrmEvent(
        `Action Synced • Reply sent + CRM updated (${getCurrentTime()})`
      );
    }, 650);
  };

  const handleReset = () => {
    setIsTyping(false);
    setCrmEvent("Session reset • Agent active");
    setMessages([
      {
        id: "m0",
        sender: "bot",
        text: config.initialGreeting,
        time: getCurrentTime(),
      },
    ]);
  };

  const whatsappSetupUrl = `https://wa.me/919672660338?text=${encodeURIComponent(
    `Hi Abhishek, I tested the live WhatsApp AI Receptionist on Codube${
      cityName ? ` (${cityName})` : ""
    } and want to deploy it for my business.`
  )}`;

  const innerContent = (
    <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-slate-950 via-[#06231d] to-slate-950 border border-emerald-500/25 p-5 sm:p-8 lg:p-10 shadow-2xl overflow-clip text-white">
      {/* Subtle Ambient Mesh (bounded cleanly to prevent horizontal scrollWidth expansion) */}
      <div className="absolute inset-0 overflow-clip rounded-[28px] sm:rounded-[36px] pointer-events-none">
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.38) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(20,184,166,0.35) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full min-w-0">
        {/* LEFT COLUMN: VISUAL PROOF + LIVE CRM TELEMETRY */}
        <div className="lg:col-span-6 space-y-6 text-left min-w-0">
          {/* Switchable High-Contrast Visual Showcase Card */}
          <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl group">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={config.visualImage}
                alt={config.visualLabel}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                quality={82}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

            {/* Top Left Verified Latency Pill */}
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-emerald-500/40 text-[11px] font-mono font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE BOT • {lastLatency} LATENCY</span>
            </div>

            {/* Bottom Floating Visual Caption */}
            <div className="absolute bottom-3 inset-x-3 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block font-bold">
                  ACTIVE INDUSTRY PRESET
                </span>
                <span className="text-xs sm:text-sm font-bold text-white truncate block">
                  {config.visualLabel}
                </span>
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-[11px] font-mono font-bold text-emerald-300">
                Online 24/7
              </span>
            </div>
          </div>

          {/* Interactive Persona Switcher */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
              SWITCH LIVE INDUSTRY BRAIN
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setActivePersona("clinic")}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border text-left ${
                  activePersona === "clinic"
                    ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20"
                    : "bg-white/5 text-slate-200 border-white/10 hover:bg-white/10"
                }`}
              >
                <Stethoscope className="w-4 h-4 shrink-0" />
                <span className="truncate">🏥 Clinic / Doctor AI</span>
              </button>

              <button
                type="button"
                onClick={() => setActivePersona("realestate")}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border text-left ${
                  activePersona === "realestate"
                    ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20"
                    : "bg-white/5 text-slate-200 border-white/10 hover:bg-white/10"
                }`}
              >
                <Building2 className="w-4 h-4 shrink-0" />
                <span className="truncate">🏢 Real Estate / Sales</span>
              </button>
            </div>
          </div>

          {/* 3 Bold Scannable Metric Pills */}
          <div className="grid grid-cols-3 gap-2.5">
            {config.metrics.map((m) => (
              <div
                key={m.label}
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-center sm:text-left"
              >
                <div className="text-lg sm:text-2xl font-black text-emerald-400 font-mono">
                  {m.value}
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-300 leading-tight mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Live CRM Sync Strip + Workflow Thumbnail */}
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-emerald-500/25 flex items-center gap-3.5 shadow-lg">
            <Image
              src="/images/redesign/service-whatsapp-ai.jpg"
              alt="WhatsApp AI CRM neural pipeline"
              width={64}
              height={48}
              sizes="64px"
              quality={80}
              className="w-16 h-12 rounded-xl object-cover shrink-0 border border-white/15 hidden sm:block"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
                <Activity className="w-3.5 h-3.5 shrink-0" />
                <span>LIVE CRM &amp; CALENDAR FEED</span>
              </div>
              <p className="text-xs font-semibold text-slate-100 truncate mt-0.5">
                {crmEvent}
              </p>
            </div>
            <CalendarCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          </div>

          {/* Direct Booking & WhatsApp CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                openBookingModal(
                  "24/7 WhatsApp AI Receptionist",
                  cityName
                    ? `Deploy WhatsApp AI Bot (${activePersona}) in ${cityName}`
                    : `Deploy WhatsApp AI Bot (${activePersona})`
                )
              }
              className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 transition-all active:scale-95 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book This AI Setup</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <a
              href={whatsappSetupUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white/10 text-white hover:bg-white/20 border border-white/15 transition-all inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400 fill-current shrink-0" />
              <span>Test on Real WhatsApp</span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: REALISTIC iPHONE 16 PRO WHATSAPP SIMULATOR */}
        <div className="lg:col-span-6 flex justify-center min-w-0">
          <div className="w-full max-w-[340px] sm:max-w-[385px] relative select-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-teal-400/10 to-transparent blur-xl rounded-[44px] pointer-events-none" />

            {/* Titanium Bezel */}
            <div className="relative rounded-[44px] sm:rounded-[50px] p-[8px] sm:p-[9px] bg-gradient-to-b from-slate-600 via-slate-800 to-slate-900 shadow-[0_28px_70px_rgba(0,0,0,0.55)] border border-white/15">
              {/* Screen */}
              <div className="rounded-[36px] sm:rounded-[41px] overflow-hidden bg-[#EFEAE2] flex flex-col h-[535px] sm:h-[580px] relative">
                {/* iOS Status Bar */}
                <div className="bg-[#008069] pt-2 pb-1.5 px-5 flex items-center justify-between text-white text-[11px] font-semibold relative z-20">
                  <span className="w-12 text-left font-mono">9:41</span>
                  <div className="w-20 sm:w-24 h-4 bg-black rounded-full flex items-center justify-between px-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-900" />
                  </div>
                  <div className="w-12 flex items-center justify-end gap-1.5">
                    <span className="text-[10px] font-bold">5G</span>
                    <div className="w-4 h-2.5 border border-white rounded-[3px] p-[1px] flex items-center">
                      <div className="w-full h-full bg-white rounded-[1px]" />
                    </div>
                  </div>
                </div>

                {/* WhatsApp Business Verified Header */}
                <div className="bg-[#008069] px-3 sm:px-4 py-2.5 text-white flex items-center justify-between shadow-md z-10">
                  <div className="flex items-center gap-2 min-w-0">
                    <ChevronLeft className="w-5 h-5 -mr-1 shrink-0" />
                    <div className="relative shrink-0">
                      <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-base border border-white/30">
                        {config.avatarIcon}
                      </div>
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#008069]" />
                    </div>
                    <div className="text-left min-w-0">
                      <div className="flex items-center gap-1">
                        <h4 className="text-xs sm:text-[13px] font-bold text-white truncate max-w-[140px] sm:max-w-[165px]">
                          {config.name}
                        </h4>
                        <span className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center text-[9px] text-[#008069] font-black shrink-0">
                          ✓
                        </span>
                      </div>
                      <div className="text-[10px] text-emerald-100 truncate">
                        {isTyping ? (
                          <span className="font-semibold animate-pulse text-white">
                            AI typing response...
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 inline-block animate-pulse" />
                            <span>online • {lastLatency} avg speed</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    title="Restart chat"
                    className="p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Chat Body */}
                <div
                  ref={chatContainerRef}
                  className="flex-1 p-3 sm:p-4 overflow-y-auto space-y-3 text-left text-xs scroll-smooth"
                  style={{
                    backgroundColor: "#EFEAE2",
                    backgroundImage: `radial-gradient(rgba(0,0,0,0.045) 1px, transparent 1px)`,
                    backgroundSize: "18px 18px",
                  }}
                >
                  <div className="text-center my-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFEECD] text-[10px] text-[#54656F] border border-amber-200/50">
                      <span>🔒 Verified Codube AI Receptionist</span>
                    </span>
                  </div>

                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${
                        m.sender === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[87%] rounded-2xl p-2.5 sm:p-3 shadow-sm leading-relaxed whitespace-pre-line text-xs ${
                          m.sender === "user"
                            ? "bg-[#D9FDD3] text-[#111B21] rounded-tr-none border border-emerald-200/50"
                            : "bg-white text-[#111B21] rounded-tl-none border border-slate-200/60"
                        }`}
                      >
                        <p>{m.text}</p>
                        <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-[#667781]">
                          <span>{m.time}</span>
                          {m.sender === "user" && (
                            <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex items-start">
                      <div className="bg-white rounded-2xl rounded-tl-none px-3.5 py-2.5 shadow-sm border border-slate-200/60 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#008069] animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-[#008069] animate-bounce [animation-delay:0.18s]" />
                        <span className="w-2 h-2 rounded-full bg-[#008069] animate-bounce [animation-delay:0.36s]" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Reply Chips */}
                <div className="p-2 sm:p-2.5 bg-white/95 border-t border-slate-200">
                  <div className="text-[10px] text-slate-500 font-mono text-left mb-1.5 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    <span>TAP A PROMPT TO TEST:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {config.quickReplies.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={isTyping}
                        onClick={() => handleSendMessage(q)}
                        className="px-2.5 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-600 hover:text-white border border-slate-200 text-[10px] sm:text-[11px] font-semibold text-slate-800 transition-all active:scale-95 text-left disabled:opacity-50 cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage(inputText);
                  }}
                  className="bg-[#F0F2F5] p-2 flex items-center gap-1.5 border-t border-slate-200"
                >
                  <div className="flex items-center gap-1 text-slate-500 pl-1">
                    <Smile className="w-4 h-4" />
                    <Paperclip className="w-4 h-4" />
                  </div>

                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 min-w-0 bg-white text-[11px] sm:text-xs text-slate-900 placeholder-slate-400 px-3 py-2 rounded-full focus:outline-none focus:ring-1 focus:ring-emerald-500 border border-slate-200"
                  />

                  <button
                    type="submit"
                    disabled={!inputText.trim() || isTyping}
                    className="w-8 h-8 rounded-full bg-[#008069] text-white flex items-center justify-center hover:bg-emerald-700 transition-colors disabled:opacity-40 cursor-pointer shrink-0"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </form>

                {/* Home Bar */}
                <div className="bg-[#F0F2F5] pb-1 pt-0.5 flex justify-center">
                  <div className="w-28 h-1 bg-slate-400 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return innerContent;
  }

  return (
    <section
      className="relative py-16 sm:py-24 bg-white overflow-hidden"
      id="ai-simulator"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Crisp Minimal Header */}
        <GsapReveal className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold tracking-widest uppercase shadow-sm">
            <Bot className="w-3.5 h-3.5 text-emerald-600" />
            <span>LIVE INTERACTIVE AI COMMAND CENTER</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Test Our 24/7 WhatsApp AI{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Receptionist Live.
            </span>
          </h2>

          <p className="text-xs sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Tap any prompt inside the phone below to watch real-time lead qualification, calendar sync, and sub-2-second replies.
          </p>
        </GsapReveal>

        {innerContent}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            7-Day Turnkey Setup
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Official WhatsApp Business API
          </span>
        </div>
      </div>
    </section>
  );
}
