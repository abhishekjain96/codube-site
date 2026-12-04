"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Calendar } from "lucide-react";
import CodubeLogo from "./CodubeLogo";
import { openBookingModal } from "./BookingModal";

const navLinks = [
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "Process", href: "/process" },
  { name: "Why Us", href: "/why-us" },
  { name: "Free AI Tools", href: "/tools", isBadge: true },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] py-3"
            : "bg-white/80 backdrop-blur-md border-b border-transparent py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center shrink-0">
              <CodubeLogo size="md" />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href + "/"));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative text-sm font-medium tracking-wide transition-colors duration-200 py-1.5 flex items-center gap-1.5 ${
                      isActive
                        ? "text-slate-950 font-bold"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    <span>{link.name}</span>
                    {"isBadge" in link && link.isBadge && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-white font-mono text-[9px] font-black tracking-wider uppercase shadow-[0_0_8px_rgba(16,185,129,0.35)]">
                        FREE
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action: Book a Service */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-slate-950 text-white hover:bg-emerald-600 hover:shadow-[0_6px_20px_rgba(16,185,129,0.35)] transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book a Service</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-emerald-600" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-white/98 backdrop-blur-2xl pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            <Link
              href="/"
              className={`px-4 py-3.5 rounded-2xl text-base font-bold transition-colors ${
                pathname === "/"
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-800 hover:bg-slate-50"
              }`}
            >
              Home
            </Link>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-3.5 rounded-2xl text-base font-bold flex items-center justify-between transition-colors ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span>{link.name}</span>
                  {"isBadge" in link && link.isBadge && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500 text-white font-mono text-[10px] font-black uppercase">
                      FREE
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              href="/about"
              className="px-4 py-3.5 rounded-2xl text-base font-bold text-slate-800 hover:bg-slate-50"
            >
              About Studio
            </Link>
          </nav>

          <div className="space-y-3 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openBookingModal();
              }}
              className="w-full py-4 rounded-2xl text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Service Now</span>
            </button>
            <a
              href="https://wa.me/919672660338?text=Hi%20Abhishek%2C%20I%20want%20to%20book%20a%20service%20with%20Codube."
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-2xl text-sm font-bold bg-slate-950 text-white flex items-center justify-center gap-2"
            >
              <span>WhatsApp Direct (+91 96726 60338)</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
