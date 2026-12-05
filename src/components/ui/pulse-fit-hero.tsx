"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NavigationItem {
  label: string;
  hasDropdown?: boolean;
  onClick?: () => void;
  href?: string;
}

export interface ShowcaseCard {
  image: string;
  category: string;
  title: string;
  metrics?: string;
  onClick?: () => void;
}

export interface PulseFitHeroProps {
  logo?: React.ReactNode | string;
  navigation?: NavigationItem[];
  ctaButton?: {
    label: string;
    onClick: () => void;
  };
  title: string | React.ReactNode;
  subtitle: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  disclaimer?: string;
  socialProof?: {
    avatars: string[];
    text: string;
    badge?: string;
  };
  programs?: ShowcaseCard[];
  className?: string;
  children?: React.ReactNode;
}

export function PulseFitHero({
  logo = "Codube.",
  navigation = [
    { label: "Services" },
    { label: "Systems", hasDropdown: true },
    { label: "Case Studies" },
    { label: "Pricing" },
    { label: "Contact" },
  ],
  ctaButton,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  disclaimer,
  socialProof,
  programs = [],
  className,
  children,
}: PulseFitHeroProps) {
  return (
    <section
      className={cn(
        "relative w-full min-h-screen flex flex-col overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/60",
        className
      )}
      role="banner"
      aria-label="Hero section"
    >
      {/* Background Ambient Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] pointer-events-none opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(16, 185, 129, 0.25), rgba(52, 211, 153, 0.08) 60%, transparent 80%)",
        }}
      />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 flex flex-row justify-between items-center px-6 sm:px-8 lg:px-16 pt-8 pb-6"
      >
        {/* Logo */}
        <div className="font-black text-2xl tracking-tight text-slate-950 flex items-center gap-2">
          {logo}
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex flex-row items-center gap-8" aria-label="Main navigation">
          {navigation.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className="flex flex-row items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
            >
              <span>{item.label}</span>
              {item.hasDropdown && (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-slate-400">
                  <path
                    d="M4 6L8 10L12 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        {ctaButton && (
          <button
            onClick={ctaButton.onClick}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white text-slate-900 border border-slate-200/80 shadow-xs hover:border-emerald-500 hover:text-emerald-700 hover:shadow-sm transition-all active:scale-95"
          >
            {ctaButton.label}
          </button>
        )}
      </motion.header>

      {/* Main Content */}
      {children ? (
        <div className="relative z-10 flex-1 flex items-center justify-center w-full">
          {children}
        </div>
      ) : (
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center text-center max-w-4xl space-y-6 sm:space-y-8"
          >
            {/* Social Proof Badge */}
            {socialProof && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/90 border border-emerald-200 shadow-2xs backdrop-blur-sm"
              >
                <div className="flex flex-row -space-x-2">
                  {socialProof.avatars.map((avatar, index) => (
                    <Image
                      key={index}
                      src={avatar}
                      alt={`Leader ${index + 1}`}
                      width={28}
                      height={28}
                      sizes="28px"
                      quality={80}
                      className="rounded-full border-2 border-white w-7 h-7 object-cover shadow-2xs"
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-800 tracking-tight">
                  {socialProof.text}
                </span>
                {socialProof.badge && (
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[11px] font-bold border border-emerald-200">
                    {socialProof.badge}
                  </span>
                )}
              </motion.div>
            )}

            {/* Title */}
            <h1 className="font-black text-slate-950 text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1]">
              {title}
            </h1>

            {/* Subtitle */}
            <p className="font-normal text-slate-600 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            {/* Action Buttons */}
            {(primaryAction || secondaryAction) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-4 pt-2 w-full sm:w-auto"
              >
                {primaryAction && (
                  <button
                    onClick={primaryAction.onClick}
                    className="w-full sm:w-auto flex flex-row items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-white bg-emerald-600 hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all active:scale-95 group"
                  >
                    <span>{primaryAction.label}</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      <path
                        d="M7 10H13M13 10L10 7M13 10L10 13"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                )}

                {secondaryAction && (
                  <button
                    onClick={secondaryAction.onClick}
                    className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm sm:text-base text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/90 shadow-2xs transition-all active:scale-95"
                  >
                    {secondaryAction.label}
                  </button>
                )}
              </motion.div>
            )}

            {/* Disclaimer */}
            {disclaimer && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-xs sm:text-sm text-slate-500 font-mono tracking-wide"
              >
                {disclaimer}
              </motion.p>
            )}
          </motion.div>
        </div>
      )}

      {/* Showcase Cards Carousel */}
      {programs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="relative z-10 w-full overflow-hidden py-10"
        >
          {/* Gradient Edge Overlays */}
          <div
            className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none w-20 sm:w-36"
            style={{
              background: "linear-gradient(90deg, #F8FAFC 0%, rgba(248, 250, 252, 0) 100%)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none w-20 sm:w-36"
            style={{
              background: "linear-gradient(270deg, #F8FAFC 0%, rgba(248, 250, 252, 0) 100%)",
            }}
          />

          {/* Scrolling Container */}
          <motion.div
            className="flex items-center gap-6 pl-6"
            animate={{
              x: [0, -((programs.length * 360) / 2)],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: programs.length * 6,
                ease: "linear",
              },
            }}
          >
            {[...programs, ...programs].map((program, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03, y: -6 }}
                transition={{ duration: 0.3 }}
                onClick={program.onClick}
                className="flex-shrink-0 cursor-pointer relative overflow-hidden rounded-3xl w-[320px] sm:w-[360px] h-[440px] bg-white border border-slate-200/80 shadow-md group"
              >
                {/* Background Image */}
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  sizes="(max-width: 640px) 320px, 360px"
                  quality={82}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Gradient Overlay for Contrast */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"
                  style={{
                    opacity: 0.88,
                  }}
                />

                {/* Card Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-2 z-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-emerald-300 uppercase tracking-widest px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-500/30">
                      {program.category}
                    </span>
                    {program.metrics && (
                      <span className="text-[11px] font-mono font-medium text-slate-300">
                        {program.metrics}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-xl sm:text-2xl text-white leading-snug">
                    {program.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

export default PulseFitHero;
