export default function Marquee() {
  const words = [
    "Sunrise goes with coffee",
    "Ideas in Motion",
    "A galaxy in my glass",
    "Sunset matches the wine",
    "Brewtiful",
    "Dark mode activated",
  ];

  const content = words.map((w) => `${w}  ✦  `).join("");

  return (
    <div className="relative py-5 border-y border-stone-800/60 overflow-hidden bg-stone-950">
      <div className="animate-marquee whitespace-nowrap">
        <span className="text-[11px] tracking-[0.3em] uppercase text-stone-600 font-medium">
          {content}
          {content}
        </span>
      </div>
    </div>
  );
}
