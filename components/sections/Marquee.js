const marquee = [
  "BIG FLAVOUR",
  "REAL CRUNCH",
  "GOOD MOOD SNACKING",
  "BANANA CHIPS",
];

export default function Marquee() {
  return (
    <div className="bg-[var(--yellow)] overflow-hidden -rotate-[1.2deg] scale-[1.02] py-[16px] border-y-2 border-[var(--ink)]">
      <div className="flex whitespace-nowrap animate-[marquee_24s_linear_infinite] font-['Space_Grotesk',sans-serif] font-bold text-[15px] min-[481px]:text-[18px] tracking-[0.08em] uppercase">
        {[0, 1].map((n) => (
          <span key={n} aria-hidden={n === 1} className="px-[28px]">
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i} className="p-0">
                {t} <b className="text-[var(--olive)]">✳</b>{" "}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
