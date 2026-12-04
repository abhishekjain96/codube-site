import React from "react";
import type { Metadata } from "next";
import ToolsClient from "./ToolsClient";

export const metadata: Metadata = {
  title: "40 Free AI, SEO & WhatsApp Growth Tools — CODUBE",
  description:
    "Use 40 free production-grade utilities built by Codube: AI GEO checker, llms.txt generator, Schema.org builder, WhatsApp flow scripts, and Next.js ROI calculators.",
  alternates: {
    canonical: "https://www.codube.com/tools",
  },
};

export default function ToolsIndexPage() {
  return <ToolsClient />;
}
