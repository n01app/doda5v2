"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Quotes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 sm:py-32 relative bg-stone-950 overflow-hidden">
      <div className="absolute inset-0 animate-shimmer" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg className="w-10 h-10 text-gold/30 mx-auto mb-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>

          <blockquote className="font-[var(--font-display)] text-2xl sm:text-3xl lg:text-4xl text-stone-200 leading-[1.4] mb-8 italic">
            La DODA5, conversațiile nu se opresc la o singură voce. Se
            construiesc din răspunsuri, reacții și momente împărtășite.
          </blockquote>

          <div className="hr-gold w-12 mx-auto mb-6" />

          <p className="text-gold text-sm tracking-wider">DODA5</p>
          <p className="text-stone-600 text-xs tracking-wide mt-1">
            Ideas in Motion
          </p>
        </motion.div>
      </div>
    </section>
  );
}
