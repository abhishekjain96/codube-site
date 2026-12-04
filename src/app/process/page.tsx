import React from "react";
import type { Metadata } from "next";
import ProcessFlow from "@/components/ProcessFlow";
import CtaBanner from "@/components/CtaBanner";
import { getSiteContent } from "@/lib/storage";

export const metadata: Metadata = {
  title: "From Idea to Launch in 7 Days — Codube Development Process",
  description:
    "A transparent, agile software engineering process that turns your idea into a live, conversion-engineered digital product with 100% source code ownership.",
  alternates: {
    canonical: "https://www.codube.com/process",
  },
};

export default function ProcessPage() {
  const content = getSiteContent();

  return (
    <div className="pt-20">
      {/* Process Flow with Hero Graphic enabled (matching Image 4) */}
      <ProcessFlow content={content} showHeroGraphic={true} />

      <CtaBanner content={content} />
    </div>
  );
}
