"use client";
import Image from "next/image";
import { motion, MotionConfig } from "motion/react";
import { me } from "@/data/portfolio";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-hidden">
        <div className="wrap grid items-end gap-6 pt-10 lg:grid-cols-[1.15fr_1fr_.65fr]">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="relative z-10 self-center lg:pb-16">
            <div className="mb-8 h-1 w-20 bg-white" />
            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight xl:text-6xl">I’m Morie, a Software Developer</h1>
            <p className="mt-5 max-w-sm text-mist">I build web, mobile and database systems that help businesses keep their sales, stock and records accurate.</p>
            <a href="#work" className="mt-8 inline-block rounded-full bg-blue px-7 py-4 font-semibold transition-transform active:scale-95">See my work</a>
          </motion.div>
          <Image src="/images/profile.webp" alt="Morie Keita" width={810} height={1080} priority className="mx-auto h-auto w-full max-w-md self-end [mask-image:linear-gradient(black_85%,transparent)]" />
          <aside className="space-y-8 self-center pb-12 text-sm text-mist">
            <div><h2 className="!text-base text-white">About me</h2><p className="my-2">Computer science graduate and database engineer in Freetown, Sierra Leone.</p><a href="#about" className="more text-white">Learn more</a></div>
            <div><h2 className="!text-base text-white">My work</h2><p className="my-2">Point of sale, startup platforms and institutional systems.</p><a href="#work" className="more text-white">Browse projects</a></div>
            <a href={me.github} className="more text-white">Follow me on GitHub</a>
          </aside>
        </div>
      </div>
    </MotionConfig>
  );
}
