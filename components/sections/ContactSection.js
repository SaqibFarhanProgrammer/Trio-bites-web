import { WhatsAppIcon } from "../Icons";
import { whatsappLink } from "../../lib/config";

export default function ContactSection() {
  return (
    <section
      className="final-cta-bg bg-[var(--olive)] text-white text-center py-[70px] px-[20px] min-[481px]:py-[85px] min-[481px]:px-[24px] relative overflow-hidden"
      id="contact"
    >
      <h2 className="font-['Space_Grotesk',sans-serif] font-bold text-[clamp(40px,6vw,72px)] leading-[0.95] tracking-[-0.07em] mt-0 mb-[20px] relative z-[1]">
        Make room
        <br />
        for the crunch.
      </h2>
      <p className="text-[14px] text-[#e4f0c8] mb-[28px] relative z-[1]">
        Big flavour energy starts with one little pack.
      </p>
      <a
        className="relative z-[1] inline-flex items-center gap-[12px] border-0 rounded-full bg-[#25d366] text-[#0d2b14] py-[14px] px-[22px] font-extrabold text-[12px] tracking-[0.04em] cursor-pointer transition-all duration-[250ms] hover:bg-white hover:text-[var(--ink)] hover:-translate-y-[3px] hover:shadow-[0_10px_24px_#72b82a33] [&_svg]:w-[20px] [&_svg]:h-[20px]"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon /> WHERE TO BUY ON WHATSAPP
      </a>
    </section>
  );
}
