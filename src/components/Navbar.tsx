"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { DURATION, EASE_OUT, SCROLL_SPRING } from "@/lib/motion";

type NavItem = readonly [label: string, id: string];

export default function Navbar({ name, items }: { name: string; items: readonly NavItem[] }) {
  const { scrollY, scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const scaleX = prefersReducedMotion ? scrollYProgress : smoothProgress;

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isScrolled = latest > 8;
    setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
  });

  useEffect(() => {
    setScrolled(window.scrollY > 8);

    let rafId = 0;
    const sectionIds = items.map(([, id]) => id);

    const updateActiveSection = () => {
      rafId = 0;

      if (window.scrollY < 100) {
        setActiveId((prev) => (prev === null ? prev : null));
        return;
      }

      const docEl = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= docEl.scrollHeight - 24;
      if (atBottom) {
        const lastId = sectionIds[sectionIds.length - 1] ?? null;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const threshold = 140;
      let current: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [items]);

  return (
    <header
      className={`sticky top-0 z-20 border-b bg-ink/95 backdrop-blur-sm transition-[box-shadow,border-color] duration-200 ease-out ${
        scrolled ? "border-white/10 shadow-[0_10px_28px_rgba(0,0,0,0.38)]" : "border-transparent shadow-none"
      }`}
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-4">
        <a href="#" className="nav-brand text-lg font-bold">
          <span className="text-sky">&lt;/&gt;</span> {name}
        </a>
        <nav aria-label="Primary" className="flex gap-4 overflow-x-auto py-1 text-sm sm:gap-7">
          {items.map(([label, id]) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative whitespace-nowrap pb-1.5 pt-1 transition-colors duration-200 ease-out hover:text-sky active:translate-y-px ${
                  isActive ? "text-sky" : ""
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-sky"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: DURATION.medium, ease: EASE_OUT }
                    }
                  />
                )}
              </a>
            );
          })}
        </nav>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]">
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left bg-sky"
        />
      </div>
    </header>
  );
}
