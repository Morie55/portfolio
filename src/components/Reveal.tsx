"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_OUT, OFFSET, STAGGER, VIEWPORT_MARGIN } from "@/lib/motion";

type StaggerContextValue = {
  claimDelay: () => number;
};

const StaggerContext = createContext<StaggerContextValue | null>(null);

export function StaggerGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const countRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const claimDelay = useCallback(() => {
    const slot = Math.min(countRef.current, STAGGER.maxBatch);
    countRef.current += 1;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      countRef.current = 0;
      timerRef.current = null;
    }, 80);

    return slot * STAGGER.items;
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <StaggerContext.Provider value={{ claimDelay }}>
      {className ? <div className={className}>{children}</div> : children}
    </StaggerContext.Provider>
  );
}

type Phase = "idle" | "hidden" | "visible";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
};

function useProgressiveReveal(explicitDelay?: number) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const stagger = useContext(StaggerContext);

  const [phase, setPhase] = useState<Phase>("idle");
  const [revealDelay, setRevealDelay] = useState(explicitDelay ?? 0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    // Keep anything already in or above the viewport immediately visible (no flash).
    if (rect.top < window.innerHeight - 12) return;

    setPhase("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight - 48) {
          const nextDelay =
            explicitDelay !== undefined ? explicitDelay : stagger ? stagger.claimDelay() : 0;
          setRevealDelay(nextDelay);
          setPhase("visible");
          observer.disconnect();
        }
      },
      { rootMargin: VIEWPORT_MARGIN, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [explicitDelay, prefersReducedMotion, stagger]);

  const animate =
    phase === "hidden"
      ? { opacity: 0, y: OFFSET.revealY }
      : { opacity: 1, y: 0 };

  const transition =
    phase === "visible"
      ? { duration: DURATION.reveal, delay: revealDelay, ease: EASE_OUT }
      : { duration: 0 };

  return { ref, animate, transition };
}

export function Reveal({ children, className, delay, as = "div" }: RevealProps) {
  const { ref, animate, transition } = useProgressiveReveal(delay);

  if (as === "li") {
    return (
      <motion.li
        ref={(node) => {
          ref.current = node;
        }}
        initial={false}
        animate={animate}
        transition={transition}
        className={className}
      >
        {children}
      </motion.li>
    );
  }

  return (
    <motion.div
      ref={(node) => {
        ref.current = node;
      }}
      initial={false}
      animate={animate}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: Omit<RevealProps, "delay">) {
  return (
    <Reveal as={as} className={className}>
      {children}
    </Reveal>
  );
}
