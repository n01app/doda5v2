"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        <img
          src="/images/blog-06.jpg"
          alt=""
          className="w-full h-full object-cover scale-110"
          style={{ filter: "brightness(0.25) saturate(0.7)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-transparent to-stone-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/40 to-transparent" />
      </div>

      {/* Floating accent orbs */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gold/[0.03] blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-gold/[0.02] blur-[80px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-gold/70 text-[11px] sm:text-xs tracking-[0.4em] uppercase mb-8 font-medium"
        >
          Cafenea de Specialitate &bull; Co-working Space
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-[var(--font-display)] text-[clamp(3.5rem,12vw,10rem)] leading-[0.9] font-semibold tracking-tight mb-8"
        >
          <span className="text-stone-100">DODA</span>
          <span className="text-gradient">5</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="hr-gold w-24 mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="font-[var(--font-display)] italic text-stone-400 text-xl sm:text-2xl md:text-3xl tracking-wide mb-4"
        >
          Ideas in Motion
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="text-stone-500 text-sm sm:text-base max-w-lg mx-auto leading-relaxed mb-12"
        >
          Un colț de liniște în inima Bucureștiului, unde cafeaua de
          specialitate se întâlnește cu ideile mari și conversațiile bune.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="group relative inline-flex items-center justify-center px-8 py-3.5 overflow-hidden rounded-full"
          >
            <span className="absolute inset-0 bg-gold rounded-full transition-transform duration-500 group-hover:scale-105" />
            <span className="relative text-stone-950 text-[13px] tracking-[0.15em] uppercase font-semibold">
              Descoperă Meniul
            </span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-stone-700 text-stone-400 text-[13px] tracking-[0.15em] uppercase font-medium rounded-full hover:border-gold/50 hover:text-gold transition-all duration-500"
          >
            Vizitează-ne
          </a>
        </motion.div>
      </div>

      {/* Bottom fade + scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-stone-600 text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-stone-600 to-transparent"
        />
      </motion.div>
    </section>
  );
}
