export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[#fff8e9] py-[35px]">
      <div className="mx-auto w-[min(100%-32px,600px)] min-[801px]:w-[min(1180px,calc(100%-48px))] flex flex-col min-[801px]:flex-row items-center justify-between gap-[20px] text-center min-[801px]:text-left">
        <a
          className="font-['Space_Grotesk',sans-serif] font-bold text-[27px] tracking-[-1.7px]"
          href="#"
        >
          trio<span className="text-[var(--olive)]">.</span>bites
        </a>
        <p className="text-[11px] text-[#a9a18f]">
          © 2026 Trio Bites. Made for good snack moments.
        </p>
        <div className="flex justify-center min-[801px]:justify-end gap-[20px] text-[11px] font-bold">
          <a href="#story">OUR STORY</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">CONTACT</a>
        </div>
      </div>
    </footer>
  );
}
