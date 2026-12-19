import Image from "next/image";
import { reels } from "../lib/data";
import { INSTAGRAM_URL } from "../lib/config";
import {
  InstagramIcon,
  YouTubeIcon,
  TikTokIcon,
  FacebookIcon,
  PinterestIcon,
  LinkedInIcon,
} from "./Icons";

const floatIcons = [
  {
    key: "yt",
    Icon: YouTubeIcon,
    pos: "left-[6%] top-[11%] max-[800px]:h-[46px] max-[800px]:w-[46px] max-[800px]:[&_svg]:h-6 max-[800px]:[&_svg]:w-6",
  },
  {
    key: "tt",
    Icon: TikTokIcon,
    pos: "left-[35%] top-[5%] max-[800px]:h-[46px] max-[800px]:w-[46px] max-[800px]:[&_svg]:h-6 max-[800px]:[&_svg]:w-6",
  },
  {
    key: "ig",
    Icon: InstagramIcon,
    pos: "left-[63%] top-[6%] max-[800px]:h-[46px] max-[800px]:w-[46px] max-[800px]:[&_svg]:h-6 max-[800px]:[&_svg]:w-6",
  },
  {
    key: "pin",
    Icon: PinterestIcon,
    pos: "right-[4%] top-[30%] max-[800px]:h-[46px] max-[800px]:w-[46px] max-[800px]:[&_svg]:h-6 max-[800px]:[&_svg]:w-6",
  },
  {
    key: "fb",
    Icon: FacebookIcon,
    pos: "right-[7%] bottom-[12%] max-[800px]:h-[46px] max-[800px]:w-[46px] max-[800px]:[&_svg]:h-6 max-[800px]:[&_svg]:w-6",
  },
  {
    key: "in",
    Icon: LinkedInIcon,
    pos: "left-[3%] bottom-[24%] max-[800px]:h-[46px] max-[800px]:w-[46px] max-[800px]:[&_svg]:h-6 max-[800px]:[&_svg]:w-6",
  },
];

export default function ReelsShowcase() {
  return (
    <section
      className="reels-stage relative overflow-hidden py-[110px] max-[800px]:py-[75px]"
      id="instagram"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-48px))] max-[800px]:w-[min(100%-32px,600px)]">
        {/* Header */}
        <div className="reveal mx-auto mb-[38px] max-w-[760px] text-center">
          <div className="inline-flex items-center gap-[10px] rounded-full border border-[#dce8c8] px-4 py-[9px] text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#477d22]">
            <span className="grid h-[22px] w-[22px] place-items-center rounded-[7px] bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-[14px] text-white">
              ◎
            </span>
            Follow us on Instagram
          </div>
          <h2 className="mx-0 my-[18px] mb-3 font-['Space_Grotesk',sans-serif] text-[clamp(38px,5vw,58px)] font-bold leading-none -tracking-[0.06em]">
            Our Latest <span className="text-[#68a92b]">Reels</span>
          </h2>
          <p className="text-[14px] leading-[1.7] text-[var(--muted)]">
            Watch the crunch, discover the flavour, and get a little
            behind-the-scenes taste of Trio Bites.
          </p>
        </div>

        {/* Stage */}
        <div className="reveal relative overflow-hidden rounded-[32px]  px-6 pb-16 pt-20 max-[800px]:px-0 max-[800px]:pb-9 max-[800px]:pt-[70px]">
          {floatIcons.map(({ key, Icon, pos }) => (
            <span
              key={key}
              className={`pointer-events-none absolute z-[1] grid h-[68px] w-[68px] place-items-center rounded-full bg-white shadow-[0_12px_28px_#40331b1f] [&_svg]:h-[34px] [&_svg]:w-[34px] ${pos}`}
            >
              <Icon />
            </span>
          ))}

          <div className="relative z-[2] flex items-end justify-center gap-[clamp(16px,3vw,44px)] max-[800px]:justify-start max-[800px]:overflow-x-auto max-[800px]:px-6 max-[800px]:pb-7 max-[800px]:[scroll-snap-type:x_mandatory]">
            {reels.map((r, i) => (
              <a
                key={r.title}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Instagram reel: ${r.title}`}
                className={`relative block aspect-[9/18.5] w-[clamp(190px,23vw,270px)] shrink-0 rounded-[40px] bg-white p-[6px] shadow-[0_0_0_1px_#d8cbb0,0_26px_50px_#40331b30] transition-transform duration-300 hover:-translate-y-2 max-[800px]:w-[68vw] max-[800px]:max-w-[250px] max-[800px]:[scroll-snap-align:center] ${
                  i === 1 ? "mb-10 max-[800px]:mb-0" : ""
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-[#1b1a14] text-white">
                  <Image
                    src={r.img}
                    alt={r.alt}
                    fill
                    sizes="(max-width:800px) 70vw, 270px"
                    className="object-cover"
                  />
                  <span className="absolute left-1/2 top-2 z-[3] -ml-[17%] h-5 w-[34%] rounded-full bg-[#111]" />
                  <span className="absolute left-4 top-10 z-[2] text-[15px] font-extrabold [text-shadow:0_1px_6px_#0008]">
                    Reels
                  </span>
                  <span className="absolute left-1/2 top-[46%] z-[2] grid h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-[#111]/80 text-[20px] backdrop-blur-md">
                    ▶
                  </span>
                  <div className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-black/80 to-transparent px-4 pb-5 pt-20">
                    <span className="mb-2 inline-block rounded-full bg-white/20 px-[9px] py-1 text-[11px] font-bold">
                      {r.time}
                    </span>
                    <h3 className="m-0 mb-1.5 font-['Space_Grotesk',sans-serif] text-[16px] font-bold leading-[1.2]">
                      {r.title}
                    </h3>
                    <p className="m-0 text-[11.5px] leading-[1.5] text-[#f1ead8]">
                      {r.text}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="reveal mt-[34px] text-center">
          <a
            className="inline-flex items-center gap-[11px] rounded-full bg-[#f5bd32] px-6 py-[15px] text-[12px] font-extrabold text-[#17140f] transition-[transform,background] duration-[250ms] hover:-translate-y-[3px] hover:bg-[#72b82a]"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="grid h-[22px] w-[22px] place-items-center rounded-[7px] bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-[14px] text-white">
              ◎
            </span>
            FOLLOW US ON INSTAGRAM ↗
          </a>
        </div>
      </div>
    </section>
  );
}
