"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const INACTIVE_TITLES = [
  "Book Your Free Strategy Call • Codube",
  "24/7 WhatsApp AI & Web Studio • Codube",
];

export default function DynamicTabTitle() {
  const pathname = usePathname();
  const originalTitleRef = useRef<string>("");
  const inactiveIdxRef = useRef(0);

  useEffect(() => {
    // Preserve the server-rendered SEO <title> for each route
    originalTitleRef.current = document.title;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!originalTitleRef.current) {
          originalTitleRef.current = document.title;
        }
        document.title =
          INACTIVE_TITLES[inactiveIdxRef.current % INACTIVE_TITLES.length];
        inactiveIdxRef.current += 1;
      } else if (originalTitleRef.current) {
        document.title = originalTitleRef.current;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pathname]);

  return null;
}
