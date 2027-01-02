"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import "./scroll-stories.css";

const readingRoutes = ["/blog", "/compare", "/resources/comparison", "/guides", "/lab-test", "/privacy", "/research", "/terms"];

export default function ScrollMotion({ children }: { children: ReactNode }) {
  const path = usePathname();
  const reading = readingRoutes.some(route => path === route || path.startsWith(route + "/"));
  return (
    <MotionConfig reducedMotion="user">
      {reading && <div className="reading-progress" aria-hidden="true" />}
      {children}
    </MotionConfig>
  );
}
