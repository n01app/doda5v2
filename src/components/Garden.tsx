"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Garden() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="garden" ref={ref} className="relative overflow-hidden">
      {/* Full-bleed garden image */}
      <div className="relative h-[70vh] min-h-[500px]">
        <img
          src="/images/blog-07.jpg"
          alt="Grădina DODA5 — terasă cu pietriș alb, maslin și citate pe pereți"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/50 to-transparent" />

        {/* Overlay content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-20 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-gold text-[11px] tracking-[0.4em] uppercase mb-4 font-medium"
          >
            Grădina Secretă
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.15] mb-6"
          >
            Un maslin, pietriș alb{" "}
            <span className="italic text-gradient">și liniște</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-stone-400 text-[15px] leading-[1.8] max-w-xl"
          >
            În curtea din spate, departe de agitația orașului, te așteaptă un
            spațiu intim cu un maslin impunător, pietriș alb și plante verzi.
            Pe pereți, citatele noastre: &ldquo;Sunrise goes with
            coffee&rdquo;, &ldquo;Sunset matches the wine&rdquo; și
            &ldquo;Dark mode activated — switch from coffee to wine&rdquo;.
          </motion.p>
        </div>
      </div>

      {/* Two-image strip below */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        <div className="img-reveal h-[400px] relative">
          <img
            src="/images/blog-01.jpg"
            alt="Vedere din interior spre grădina cu maslinul"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-950/20" />
        </div>
        <div className="img-reveal h-[400px] relative">
          <img
            src="/images/blog-08.jpg"
            alt="Latte art DODA5 cu croissant și rozmarin pe terasă"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-950/20" />
        </div>
      </div>
    </section>
  );
}
