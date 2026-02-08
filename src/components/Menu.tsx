"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const categories = [
  {
    id: "espresso",
    label: "Espresso",
    items: [
      { name: "Espresso", desc: "Double shot, single origin, extras cu precizie", price: "16" },
      { name: "Cappuccino", desc: "Clasic italian, microfoam catifelat, echilibru perfect", price: "20" },
      { name: "Flat White", desc: "Textura densă, double ristretto, latte art", price: "22" },
      { name: "Special / Tropical", desc: "Creații sezoniere, arome unice, mereu în mișcare", price: "30 / 38" },
    ],
  },
  {
    id: "ceai",
    label: "Ceai & Altele",
    items: [
      { name: "Matcha Latte", desc: "Pudră de ceai verde japonez, lapte catifelat, latte art", price: "28" },
      { name: "Chai Latte", desc: "Prana Chai original blend, aromat și reconfortant", price: "28" },
      { name: "Ceai / Latte de Ceai", desc: "Selecție KafFa Tea, premium, cald sau cu lapte", price: "28 / 32" },
      { name: "Ciocolată cu Rom", desc: "Caldă, intensă, cu o notă de rom pentru zilele reci", price: "27 / 34" },
      { name: "Fresh Juice", desc: "Sucuri naturale, storcse proaspăt în fiecare zi", price: "27" },
    ],
  },
  {
    id: "food",
    label: "Dulce & Sărat",
    items: [
      { name: "Croissant", desc: "Cu unt, crocant, proaspăt în fiecare dimineață", price: "14" },
      { name: "Sandwich", desc: "Pui, ou, bacon, salată verde, pâine artizanală", price: "32" },
      { name: "Cheesecake", desc: "Cremos, stil New York, topping de fructe de sezon", price: "22" },
      { name: "Banana Bread", desc: "Cald, cu nuci crocante, rețetă proprie", price: "16" },
      { name: "Avocado Toast", desc: "Pe sourdough, smashed avo, fulgi de chili", price: "28" },
    ],
  },
];

export default function Menu() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section
      id="menu"
      ref={ref}
      className="section-pad relative bg-stone-950 overflow-hidden"
    >
      {/* Subtle bg image */}
      <div className="absolute inset-0 opacity-[0.03]">
        <img src="/images/blog-08.jpg" alt="" className="w-full h-full object-cover" />
      </div>

      <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-[11px] tracking-[0.4em] uppercase mb-5 font-medium">
            Ce Servim
          </p>
          <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-6xl text-stone-100 mb-4">
            Meniul
          </h2>
          <div className="hr-gold w-16 mx-auto" />
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-2 mb-14"
        >
          {categories.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className={`px-6 py-2.5 rounded-full text-[12px] tracking-[0.15em] uppercase font-medium transition-all duration-500 ${
                active === i
                  ? "bg-gold text-stone-950"
                  : "border border-stone-800 text-stone-500 hover:border-stone-600 hover:text-stone-300"
              }`}
            >
              {c.label}
            </button>
          ))}
        </motion.div>

        {/* Items */}
        <div className="space-y-0">
          {categories[active].items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="group border-b border-stone-800/50 py-6 flex items-start justify-between gap-6 hover:border-gold/30 transition-colors duration-500"
            >
              <div className="flex-1 min-w-0">
                <h3 className="text-stone-200 text-lg font-medium mb-1 group-hover:text-gold transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="text-gold font-[var(--font-display)] text-xl shrink-0 pt-0.5">
                {item.price}
                <span className="text-stone-600 text-xs ml-1 font-sans">lei</span>
              </span>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-stone-700 text-xs mt-10 tracking-wide">
          Prețuri în RON &middot; Meniu orientativ, poate varia sezonier
          &middot; Cafea de specialitate SCA 80+
        </p>
      </div>
    </section>
  );
}
