"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Story() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" ref={ref} className="section-pad relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gold/[0.02] blur-[150px]" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left: image composition */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              <div className="img-reveal rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src="/images/blog-01.jpg"
                  alt="Interior DODA5 cu vedere spre grădina cu maslin"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Overlapping small image */}
              <div className="absolute -bottom-8 -right-6 w-[45%] img-reveal rounded-xl overflow-hidden shadow-2xl shadow-black/50 border-2 border-stone-900">
                <img
                  src="/images/blog-08.jpg"
                  alt="Latte art DODA5"
                  className="w-full aspect-square object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-gold flex items-center justify-center animate-float">
                <span className="text-stone-950 text-[10px] tracking-[0.15em] uppercase font-bold text-center leading-tight">
                  Est.<br />2024
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-gold text-[11px] tracking-[0.4em] uppercase mb-5 font-medium">
              Povestea Noastră
            </p>
            <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-6xl text-stone-100 leading-[1.1] mb-8">
              Unde cafeaua întâlnește{" "}
              <span className="italic text-gradient">ideile</span>
            </h2>
            <div className="hr-gold w-16 mb-8" />

            <div className="space-y-5 text-stone-400 text-[15px] leading-[1.8]">
              <p>
                Pe strada General Traian Doda, la numărul 5, am creat un spațiu
                care nu există doar pentru cafea — ci pentru tot ce se naște în
                jurul ei. Conversații care schimbă perspective, idei care prind
                formă, dimineți productive și seri cu povești.
              </p>
              <p>
                La DODA5, cafeaua nu e rezultatul întâmplării. Este rezultatul
                oamenilor care știu exact ce fac — bariști care aleg fiecare
                origine cu grijă, care extractează cu precizie și care lasă
                espressorul să primească doar o parte din aplauze.
              </p>
              <p>
                Suntem și co-working space, pentru cei care au nevoie de un
                loc în care focusul vine natural, conectivitatea e rapidă și
                cafeaua e întotdeauna la un pas distanță.
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-10 border-t border-stone-800/60">
              {[
                { value: "100%", label: "Cafea de Specialitate" },
                { value: "2.7K+", label: "Comunitate Instagram" },
                { value: "137+", label: "Momente Împărtășite" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
                >
                  <p className="text-2xl sm:text-3xl font-[var(--font-display)] text-gold mb-1">
                    {s.value}
                  </p>
                  <p className="text-stone-500 text-xs tracking-wide">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
