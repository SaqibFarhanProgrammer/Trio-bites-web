const steps = [
  [
    "01 / OPEN",
    "Crack it open",
    "Get that first look at the golden, crunchy goodness inside.",
  ],
  [
    "02 / TASTE",
    "Meet the flavour",
    "Sweet chilli and tikka fajita bring a lively twist to banana chips.",
  ],
  [
    "03 / SHARE",
    "Pass the good vibes",
    "Share a pack with your favourite people—or keep the crunch to yourself.",
  ],
];

export default function StorySection() {
  return (
    <section
      className="mx-auto w-[min(100%-32px,600px)] min-[801px]:w-[min(1180px,calc(100%-48px))] py-[75px] min-[801px]:py-[110px]"
      id="story"
    >
      <div className="reveal text-center max-w-[650px] mx-auto mb-[55px]">

        <h2 className="font-['Space_Grotesk',sans-serif] font-bold text-[clamp(38px,5vw,60px)] leading-[1] tracking-[-0.06em] my-[15px]">
          Three little steps
          <br />
          to happy snacking.
        </h2>
        <p className="text-[var(--muted)] leading-[1.7] text-[14px]">
          From the first look to the last crunchy bite, keep snack time fun.
        </p>
      </div>

      <div className="grid grid-cols-1 min-[801px]:grid-cols-3 gap-[28px]">
        {steps.map(([no, h, p]) => (
          <article
            className="reveal border-t border-[var(--line)] pt-[22px]"
            key={no}
          >
            <span className="font-['Space_Grotesk',sans-serif] font-bold text-[12px] text-[var(--olive)]">
              {no}
            </span>
            <h3 className="font-['Space_Grotesk',sans-serif] font-bold text-[24px] mt-[14px] mb-[8px]">
              {h}
            </h3>
            <p className="text-[var(--muted)] text-[13px] leading-[1.7]">
              {p}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
