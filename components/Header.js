"use client";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="wrap">
      <a className="brand" href="#" aria-label="Trio Bites home">trio<span>.</span>bites</a>
      <nav id="primary-navigation" className={open ? "open" : ""}>
        <a href="#story" onClick={close}>Our story</a>
        <a href="#instagram" onClick={close}>Instagram Reels</a>
        <a href="#flavour" onClick={close}>The flavour</a>
        <a href="#faq" onClick={close}>FAQs</a>
      </nav>
      <a className="nav-cta max-[480px]:hidden" href="#flavour">TRY THE CRUNCH <span>↗</span></a>
      <button
        className="menu"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-controls="primary-navigation"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "×" : "☰"}
      </button>
    </header>
  );
}
