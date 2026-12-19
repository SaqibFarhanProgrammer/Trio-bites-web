import Image from "next/image";

export default function FlavourSection() {
  return (
    <section
      className="product-band-bg bg-[#fff8e9] text-[#17140F] relative overflow-hidden py-[95px]"
      id="flavour"
    >
      <div className="mx-auto w-[min(100%-32px,600px)] min-[801px]:w-[min(1180px,calc(100%-48px))] grid grid-cols-1 min-[801px]:grid-cols-2 items-center gap-[50px] relative text-center min-[801px]:text-left">
        <div className="reveal">
          <Image
            src="/images/product.webp"
            width={1024}
            height={1536}
            sizes="(max-width:800px) 230px, 350px"
            alt="Trio Bites banana chips pack"
            className="w-[230px] min-[801px]:w-[min(350px,85%)] h-auto block mx-auto drop-shadow-[0_25px_30px_#0008] -rotate-[5deg] transition-transform duration-500 hover:rotate-0 hover:scale-[1.04]"
          />
        </div>

        <div className="reveal">
     
          <h2 className="font-['Space_Grotesk',sans-serif] font-bold text-[clamp(42px,5vw,66px)] leading-[0.98] tracking-[-0.06em] my-[18px]">
            Sweet chilli.
            <br />
            Tikka attitude.
          </h2>
          <p className="text-[#17140F] leading-[1.8] max-w-[470px] mx-auto min-[801px]:mx-0 text-[14px]">
            Golden banana chips with a punchy Sweet Chilli Tikka Fajita
            seasoning. Pop open the pack, pass it around, and let the crunch do
            the talking.
          </p>
          <div className="flex gap-[9px] flex-wrap justify-center min-[801px]:justify-start my-[25px]">
            <span className="border border-white/25 rounded-full py-[9px] px-[13px] text-[10px] tracking-[0.08em] uppercase text-[#17140F]">
              60g pack
            </span>
            <span className="border border-white/25 rounded-full py-[9px] px-[13px] text-[10px] tracking-[0.08em] uppercase text-[#17140F]">
              Banana chips
            </span>
            <span className="border border-white/25 rounded-full py-[9px] px-[13px] text-[10px] tracking-[0.08em] uppercase text-[#17140F]">
              Sweet chilli tikka fajita
            </span>
          </div>
          <a
            className="inline-flex items-center gap-[12px] border-0 rounded-full bg-[var(--yellow)] text-[var(--ink)] py-[14px] px-[22px] font-extrabold text-[12px] tracking-[0.04em] cursor-pointer transition-all duration-[250ms] hover:bg-[#fff0c7] hover:-translate-y-[3px] hover:shadow-[0_10px_24px_#72b82a33]"
            href="#contact"
          >
            FIND YOUR PACK <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
