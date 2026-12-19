import { faqs } from "../../lib/data";

export default function FAQSection() {
  return (
    <section
      className="mx-auto w-[min(100%-32px,600px)] min-[801px]:w-[min(1180px,calc(100%-48px))] py-[75px] min-[801px]:py-[110px]"
      id="faq"
    >
      <div className="reveal text-center max-w-[650px] mx-auto mb-[55px]">
  
        <h2 className="font-['Space_Grotesk',sans-serif] font-bold text-[clamp(38px,5vw,60px)] leading-[1] tracking-[-0.06em] my-[15px]">
          Quick bites of info.
        </h2>
      </div>

      <div className="reveal max-w-[760px] mx-auto">
        {faqs.map(([q, a]) => (
          <details
            key={q}
            className="group border-b border-[var(--line)] py-[22px]"
          >
            <summary className="cursor-pointer list-none font-['Space_Grotesk',sans-serif] font-bold text-[17px] flex justify-between items-center [&::-webkit-details-marker]:hidden after:content-['+'] group-open:after:content-['−'] after:text-[23px] after:text-[var(--olive)]">
              {q}
            </summary>
            <p className="text-[var(--muted)] text-[13px] leading-[1.7] max-w-[650px] mt-2">
              {a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
