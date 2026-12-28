"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import DownloadIcon from "@/components/DownloadIcon";
import { me } from "@/data/portfolio";
import { DURATION, HERO_DELAY, OFFSET } from "@/lib/motion";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, OFFSET.parallaxY]);

  return (
    <div ref={heroRef} className="relative overflow-hidden">
      <div className="wrap grid items-end gap-6 pt-10 lg:grid-cols-[1.15fr_1fr_.65fr]">
        <div className="relative z-10 self-center lg:pb-16">
          <div
            aria-hidden="true"
            className="hero-line mb-8 h-1 w-20 origin-left bg-white"
            style={{
              animationDuration: `${DURATION.heroLine}s`,
              animationDelay: `${HERO_DELAY.line}s`,
            }}
          />
          <h1
            className="hero-rise text-5xl font-bold leading-[1.08] tracking-tight xl:text-6xl"
            style={{
              animationDuration: `${DURATION.heroItem}s`,
              animationDelay: `${HERO_DELAY.headline}s`,
            }}
          >
            I’m Morie, a Software Developer
          </h1>
          <p
            className="hero-rise mt-5 max-w-sm text-mist"
            style={{
              animationDuration: `${DURATION.heroItem}s`,
              animationDelay: `${HERO_DELAY.body}s`,
            }}
          >
            I build web, mobile and database systems that help businesses keep their sales, stock and records accurate.
          </p>
          <div
            className="hero-rise mt-8 flex flex-wrap items-center gap-3"
            style={{
              animationDuration: `${DURATION.heroItem}s`,
              animationDelay: `${HERO_DELAY.cta}s`,
            }}
          >
            <a href="#work" className="btn-primary bg-blue text-white">
              <span>See my work</span>
              <span aria-hidden="true" className="arrow">→</span>
            </a>
            {me.cv && (
              <a
                href={me.cv}
                download={me.cvFilename}
                className="btn-outline text-white"
              >
                <DownloadIcon />
                <span>Download CV</span>
              </a>
            )}
          </div>
        </div>

        <div
          className="hero-photo self-end"
          style={{
            animationDuration: `${DURATION.heroPhoto}s`,
            animationDelay: `${HERO_DELAY.photo}s`,
          }}
        >
          <motion.div style={{ y: isDesktop && !prefersReducedMotion ? parallaxY : 0 }}>
            <Image
              src="/images/profile.webp"
              alt="Morie Keita"
              width={810}
              height={1080}
              priority
              className="mx-auto h-auto w-full max-w-md [mask-image:linear-gradient(black_85%,transparent)]"
            />
          </motion.div>
        </div>

        <aside
          className="hero-aside space-y-8 self-center pb-12 text-sm text-mist"
          style={{
            animationDuration: `${DURATION.heroAside}s`,
            animationDelay: `${HERO_DELAY.aside}s`,
          }}
        >
          <div>
            <h2 className="!text-base text-white">About me</h2>
            <p className="my-2">Computer science graduate and database engineer in Freetown, Sierra Leone.</p>
            <a href="#about" className="more text-white">
              <span>Learn more</span>
              <span aria-hidden="true" className="arrow">→</span>
            </a>
          </div>
          <div>
            <h2 className="!text-base text-white">My work</h2>
            <p className="my-2">Point of sale, startup platforms and institutional systems.</p>
            <a href="#work" className="more text-white">
              <span>Browse projects</span>
              <span aria-hidden="true" className="arrow">→</span>
            </a>
          </div>
          <a href={me.github} className="more text-white">
            <span>Follow me on GitHub</span>
            <span aria-hidden="true" className="arrow">→</span>
          </a>
        </aside>
      </div>
    </div>
  );
}
