const svg = { viewBox: "0 0 24 24", "aria-hidden": true };

export const InstagramIcon = () => (
  <svg {...svg}>
    <defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#f9ce34" /><stop offset=".5" stopColor="#ee2a7b" /><stop offset="1" stopColor="#6228d7" /></linearGradient></defs>
    <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig)" />
    <circle cx="12" cy="12" r="4.6" fill="none" stroke="#fff" strokeWidth="1.9" />
    <circle cx="17.6" cy="6.4" r="1.3" fill="#fff" />
  </svg>
);
export const YouTubeIcon = () => (
  <svg {...svg}><rect x="1.5" y="5" width="21" height="14" rx="4.5" fill="#f00" /><path d="M10 9l5.5 3-5.5 3z" fill="#fff" /></svg>
);
export const TikTokIcon = () => (
  <svg {...svg}><path d="M16.6 3c.3 2.2 1.6 3.6 3.8 3.8v2.7c-1.4.1-2.7-.3-3.8-1.1v6.1c0 3.2-2.4 5.5-5.4 5.5S5.8 17.7 5.8 14.7c0-3.1 2.6-5.6 5.8-5.2v2.8c-1.7-.4-3 .8-3 2.3 0 1.3 1 2.3 2.4 2.3 1.4 0 2.4-1 2.4-2.6V3z" fill="#111" /></svg>
);
export const FacebookIcon = () => (
  <svg {...svg}><rect x="2" y="2" width="20" height="20" rx="5" fill="#1877f2" /><path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.4 1.5-1.4h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H8v3h2.5V21z" fill="#fff" /></svg>
);
export const PinterestIcon = () => (
  <svg {...svg}><circle cx="12" cy="12" r="10" fill="#e60023" /><text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="Georgia,serif" fill="#fff">P</text></svg>
);
export const LinkedInIcon = () => (
  <svg {...svg}><rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2" /><text x="12" y="17" textAnchor="middle" fontSize="12" fontWeight="800" fontFamily="Arial,sans-serif" fill="#fff">in</text></svg>
);
export const WhatsAppIcon = () => (
  <svg {...svg}>
    <path d="M12 2.5a9.5 9.5 0 0 0-8.1 14.4L2.5 21.5l4.7-1.2A9.5 9.5 0 1 0 12 2.5z" fill="currentColor" />
    <path d="M9 7.8c.2-.4.4-.4.7-.4h.4c.1 0 .3 0 .4.3l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.1.3 0 .4.5.9 1.4 1.7 2.4 2.1.2.1.3 0 .4-.1l.6-.7c.1-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.4 0 .6-.3 1.2-.9 1.5-.6.3-1.4.3-2.3 0-2.2-.8-4.1-2.5-4.9-4.6-.3-.8-.2-1.6.2-2.2z" fill="#fff" />
  </svg>
);
