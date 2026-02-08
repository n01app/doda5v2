"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const gallery = [
  { src: "/images/blog-06.jpg", alt: "Interior — banchete verzi, pendant lights", className: "col-span-2 row-span-2" },
  { src: "/images/blog-02.jpg", alt: "The Moon — Brewtiful display", className: "col-span-1 row-span-1" },
  { src: "/images/matcha.jpg", alt: "Matcha latte — DODA5 branded cup", className: "col-span-1 row-span-1" },
  { src: "/images/blog-04.jpg", alt: "Interior — vedere de ansamblu", className: "col-span-1 row-span-2" },
  { src: "/images/event.jpg", alt: "Bright Minds Show — eveniment", className: "col-span-1 row-span-1" },
  { src: "/images/blog-03.jpg", alt: "Vitrina de prăjituri", className: "col-span-1 row-span-1" },
];

export default function Space() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="space" ref={ref} className="section-pad relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-[11px] tracking-[0.4em] uppercase mb-5 font-medium">
            Pășește Înăuntru
          </p>
          <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-6xl text-stone-100 mb-6">
            Spațiul
          </h2>
          <div className="hr-gold w-16 mx-auto mb-8" />
          <p className="text-stone-500 text-[15px] max-w-2xl mx-auto leading-relaxed">
            Design contemporan cu beton aparent, catifea verde, cupru și lemn.
            Corpuri de iluminat suspendate, plante peste tot și lumină naturală
            care inundă spațiul prin ferestrele generoase.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 auto-rows-[180px] sm:auto-rows-[220px] lg:auto-rows-[260px]"
        >
          {gallery.map((img, i) => (
            <div
              key={i}
              className={`${img.className} img-reveal rounded-lg overflow-hidden relative group cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/30 transition-all duration-700" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white text-xs tracking-wide">{img.alt}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
