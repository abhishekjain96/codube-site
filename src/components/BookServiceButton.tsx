"use client";

import React from "react";
import { Calendar, ArrowUpRight } from "lucide-react";
import { openBookingModal } from "./BookingModal";

interface BookServiceButtonProps {
  service?: string;
  contextNote?: string;
  label?: string;
  className?: string;
  showIcon?: boolean;
}

export default function BookServiceButton({
  service,
  contextNote,
  label = "Book This Service",
  className = "",
  showIcon = true,
}: BookServiceButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openBookingModal(service, contextNote)}
      className={
        className ||
        "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md transition-all active:scale-95 group cursor-pointer"
      }
    >
      {showIcon && <Calendar className="w-4 h-4 shrink-0" />}
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
    </button>
  );
}
