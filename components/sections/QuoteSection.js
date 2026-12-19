export default function QuoteSection() {
  return (
    <section className="mx-auto w-[min(100%-32px,600px)] min-[801px]:w-[min(1180px,calc(100%-48px))] py-[75px] min-[801px]:py-[110px]">
      <div className="reveal bg-[#f8e8c6] rounded-[28px] py-[35px] px-[22px] min-[801px]:p-[55px] text-center max-w-[850px] mx-auto">
        <div className="text-[var(--olive)] tracking-[5px] text-[19px]">
          ★★★★★
        </div>
        <blockquote className="font-['Space_Grotesk',sans-serif] font-semibold text-[clamp(23px,3vw,34px)] leading-[1.3] tracking-[-0.04em] my-[20px] mx-auto max-w-[690px]">
          “A familiar crunch with a flavour that takes snack time somewhere
          new.”
        </blockquote>
        <small className="text-[11px] text-[var(--muted)] font-bold tracking-[0.12em] uppercase">
          THE TRIO BITES PROMISE
        </small>
      </div>
    </section>
  );
}
