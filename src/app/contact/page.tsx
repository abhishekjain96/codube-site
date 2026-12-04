import React from "react";
import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Book a Service & Strategy Call — CODUBE",
  description:
    "Schedule a free 15-minute technical discovery session with Abhishek Jain. Book high-speed Next.js web platforms, 24/7 WhatsApp AI agents, or custom SaaS architecture.",
  alternates: {
    canonical: "https://www.codube.com/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
