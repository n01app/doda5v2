"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const info = [
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    ),
    icon2: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    ),
    title: "Adresă",
    lines: ["Str. General Traian Doda nr. 5", "Sector 2, București"],
    link: "https://www.google.com/maps/place/DODA5/@44.4472654,26.1121042,17z",
    linkText: "Deschide în Maps →",
  },
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
    title: "Program",
    lines: [
      "Lun – Mie:  08:00 – 19:00",
      "Joi – Vin:   08:00 – 21:00",
      "Sâm – Dum: 09:00 – 21:00",
    ],
  },
  {
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    ),
    title: "Contact",
    lines: ["WhatsApp: 0765.472.825"],
    link: "https://wa.me/40765472825",
    linkText: "Trimite mesaj →",
    link2: "https://www.instagram.com/doda5_ideas_in_motion/",
    linkText2: "@doda5_ideas_in_motion",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="section-pad relative bg-stone-950 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-[11px] tracking-[0.4em] uppercase mb-5 font-medium">
            Te Așteptăm
          </p>
          <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-6xl text-stone-100 mb-4">
            Unde Ne Găsești
          </h2>
          <div className="hr-gold w-16 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {info.map((item, i) => (
              <div
                key={i}
                className="flex gap-5 p-6 rounded-xl border border-stone-800/50 bg-stone-900/30 hover:border-stone-700/50 transition-colors duration-500"
              >
                <div className="w-11 h-11 rounded-full border border-stone-700/50 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                    {item.icon2}
                  </svg>
                </div>
                <div>
                  <h3 className="text-stone-200 font-medium text-sm tracking-wide mb-2">
                    {item.title}
                  </h3>
                  {item.lines.map((line, j) => (
                    <p key={j} className="text-stone-500 text-sm leading-relaxed font-mono text-[13px]">
                      {line}
                    </p>
                  ))}
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-gold/70 text-xs tracking-wide mt-3 hover:text-gold transition-colors"
                    >
                      {item.linkText}
                    </a>
                  )}
                  {item.link2 && (
                    <a
                      href={item.link2}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-gold/70 text-xs tracking-wide mt-1 hover:text-gold transition-colors"
                    >
                      {item.linkText2}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="rounded-xl overflow-hidden border border-stone-800/50 h-[460px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2849.5!2d26.1098!3d44.4473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1f900550ff11b%3A0x459116680ef1d567!2sDODA5!5e0!3m2!1sen!2sro!4v1700000000000!5m2!1sen!2sro"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.6) contrast(1.2)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="DODA5 pe Google Maps"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
