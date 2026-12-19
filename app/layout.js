import "./globals.css";
import RevealObserver from "../components/RevealObserver";
import { SITE_URL } from "../lib/config";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Trio Bites — Sweet Chilli Tikka Fajita Banana Chips",
    template: "%s | Trio Bites",
  },
  description:
    "Discover Trio Bites Sweet Chilli Tikka Fajita banana chips — a golden, crispy snack with bold sweet chilli and tikka fajita flavour.",
  keywords: [
    "Trio Bites",
    "banana chips",
    "sweet chilli tikka fajita",
    "crispy banana chips",
    "snacks",
  ],
  authors: [{ name: "Trio Bites" }],
  creator: "Trio Bites",
  publisher: "Trio Bites",
  category: "Food & Drink",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Trio Bites",
    title: "Trio Bites — Big Crunch, Bold Flavour",
    description:
      "Golden banana chips with a punchy Sweet Chilli Tikka Fajita twist.",
    images: [
      {
        url: "/images/product.webp",
        width: 1024,
        height: 1536,
        alt: "Trio Bites Sweet Chilli Tikka Fajita Banana Chips",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trio Bites — Big Crunch, Bold Flavour",
    description:
      "Golden banana chips with a punchy Sweet Chilli Tikka Fajita twist.",
    images: ["/images/product.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff8e9",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
