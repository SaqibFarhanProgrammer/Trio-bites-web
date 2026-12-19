import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="mx-auto w-[min(100%-32px,600px)] min-[801px]:w-[min(1180px,calc(100%-48px))] grid grid-cols-1 min-[801px]:grid-cols-[1.02fr_0.98fr] items-center gap-0 min-[801px]:gap-[16px] min-[1025px]:gap-[30px] pt-[30px] pb-[20px] min-[481px]:pt-[58px] min-[481px]:pb-[35px] min-[801px]:pt-[65px] min-[801px]:pb-[80px] relative">
      <div className="text-center min-[801px]:text-left">
    

        <h1 className="font-['Space_Grotesk',sans-serif] font-bold text-[clamp(54px,14vw,78px)] min-[801px]:text-[clamp(54px,7vw,92px)] leading-[0.93] tracking-[-0.075em] mt-[24px] mb-[22px] mx-auto min-[801px]:mx-0 max-w-[630px]">
          Good vibes.
          <br />
          <em className="hero-underline not-italic text-[var(--olive)] inline-block relative">
            Big crunch.
          </em>
        </h1>

        <p className="text-[16px] leading-[1.75] text-[var(--muted)] max-w-[470px] my-[25px] mx-auto min-[801px]:my-[30px] min-[801px]:mx-0">
          Meet banana chips with a flavour twist. Trio Bites brings the golden
          crunch you love, with a Sweet Chilli Tikka Fajita kick you won&apos;t
          forget.
        </p>

        <div className="flex flex-wrap min-[481px]:flex-nowrap items-center justify-center min-[801px]:justify-start gap-[14px] min-[481px]:gap-[20px]">
          <a
            className="inline-flex items-center gap-[12px] border-0 rounded-full bg-[var(--ink)] text-white py-[14px] px-[22px] font-extrabold text-[12px] tracking-[0.04em] cursor-pointer transition-all duration-[250ms] hover:bg-[var(--olive)] hover:-translate-y-[3px] hover:shadow-[0_10px_24px_#72b82a33]"
            href="#flavour"
          >
            DISCOVER THE FLAVOUR <span>↗</span>
          </a>
          <a
            className="text-[12px] font-extrabold border-b border-[var(--ink)] py-[8px]"
            href="#story"
          >
            OUR STORY ↓
          </a>
        </div>

        <div className="flex flex-wrap min-[1025px]:flex-nowrap gap-[13px] items-center justify-center min-[801px]:justify-start mt-[40px] text-[var(--muted)] text-[11px] font-bold">
          <div className="flex">
            <i className="w-[25px] h-[25px] border-2 border-[var(--cream)] rounded-full m-0 bg-[linear-gradient(135deg,#72804a,#d5d99b)]" />
            <i className="w-[25px] h-[25px] border-2 border-[var(--cream)] rounded-full -ml-[7px] bg-[linear-gradient(135deg,#82b94b,#f5bd32)]" />
            <i className="w-[25px] h-[25px] border-2 border-[var(--cream)] rounded-full -ml-[7px] bg-[linear-gradient(135deg,#91bd52,#d8e8a0)]" />
          </div>
          <span>
            <b className="text-[var(--ink)]">100% natural</b> ingredients*
          </span>
          <span>✳</span>
          <span>60g pack</span>
        </div>
      </div>

      <div className="relative grid place-items-center w-full max-w-[440px] min-[801px]:max-w-[560px] aspect-[1/1.05] justify-self-center row-start-1 min-[801px]:row-start-auto">
        <div className="absolute w-[75%] aspect-square rounded-full bg-[#4f8b24] right-[8%] top-[9%] opacity-30 blur-[1px] animate-[pulse-soft_5s_ease-in-out_infinite]" />
        <div className="absolute w-[84%] aspect-square bg-[#4f8b24] rounded-[46%_54%_61%_39%/43%_43%_57%_57%] -rotate-[13deg] right-[1%] top-[8%] animate-[morph_9s_ease-in-out_infinite]" />

        <Image
          className="relative z-[2] w-[min(390px,70%)] h-auto drop-shadow-[0_28px_24px_#4e321d35] rotate-[5deg] animate-[float_5s_ease-in-out_infinite]"
          src="/images/product.webp"
          width={1024}
          height={1536}
          priority
          sizes="(max-width:800px) 70vw, 390px"
          alt="Trio Bites Sweet Chilli Tikka Fajita Banana Chips 60 gram pack"
        />

        <div className="absolute z-[3] right-[3%] min-[801px]:right-0 top-[13%] min-[801px]:top-[18%] w-[clamp(78px,20%,112px)] aspect-square rounded-full bg-[var(--ink)] text-[var(--yellow)] grid place-items-center text-center font-['Space_Grotesk',sans-serif] font-bold text-[clamp(11px,2.6vw,15px)] leading-[1.1] rotate-[12deg] shadow-[0_8px_0_#f5bd32]">
          100%
          <br />
          NATURAL
          <br />
          <span className="text-[clamp(8px,1.8vw,10px)] tracking-[0.1em] text-white">
            GOODNESS
          </span>
        </div>

        <div className="absolute z-[3] left-0 min-[801px]:left-[2%] bottom-[9%] min-[801px]:bottom-[15%] font-['Space_Grotesk',sans-serif] font-bold text-[clamp(12px,2.8vw,17px)] -rotate-[12deg] bg-[var(--white)] py-[clamp(9px,2vw,13px)] px-[clamp(12px,2.6vw,19px)] rounded-full shadow-[0_5px_0_var(--yellow)]">
          CRUNCH HAPPY! ✳
        </div>
      </div>
    </section>
  );
}
