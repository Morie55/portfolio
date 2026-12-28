"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { SCROLL_SPRING } from "@/lib/motion";

export default function ExperienceTimeline({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const smoothScaleY = useSpring(scrollYProgress, SCROLL_SPRING);

  return (
    <div ref={containerRef} className="relative pl-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-0 top-1 w-px bg-white/15"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: prefersReducedMotion ? 1 : smoothScaleY }}
        className="pointer-events-none absolute bottom-1 left-[-0.5px] top-1 w-[2px] origin-top bg-sky"
      />
      <ol className="space-y-10">{children}</ol>
    </div>
  );
}
