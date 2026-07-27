"use client";

import { useRef } from "react";
import { useEffect } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { site } from "@/lib/site";

const HEADLINE = "Design that earns its keep.";

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll(".word");
      if (!words) return;

      gsap.set(words, { yPercent: 120, opacity: 0 });
      gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        stagger: 0.08,
        delay: 0.15,
      });
    }, headlineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden">
      <div className="container-content">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm uppercase tracking-[0.2em] text-muted mb-6"
        >
          {site.role} · Based in the U.S.
        </motion.p>

        <h1
          ref={headlineRef}
          className="font-display font-semibold text-[2.75rem] leading-[1.05] sm:text-6xl md:text-[5.5rem] md:leading-[1.02] tracking-tight text-ink text-balance max-w-4xl"
        >
          {HEADLINE.split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden align-top mr-3 md:mr-5">
              <span className="word inline-block">{word}</span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-8 max-w-xl text-lg text-muted"
        >
          {site.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="px-6 py-3 rounded-full bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors"
          >
            View case studies
          </a>
          <a
            href={`mailto:${site.email}`}
            className="px-6 py-3 rounded-full border border-line text-sm font-medium text-ink hover:border-ink transition-colors"
          >
            Let&apos;s talk
          </a>
        </motion.div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-accentSoft blur-3xl opacity-70"
      />
    </section>
  );
}
