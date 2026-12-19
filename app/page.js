import Header from "../components/Header";
import ReelsShowcase from "../components/ReelsShowcase";
import HeroSection from "../components/sections/HeroSection";
import Marquee from "../components/sections/Marquee";
import FlavourSection from "../components/sections/FlavourSection";
import StorySection from "../components/sections/StorySection";
import QuoteSection from "../components/sections/QuoteSection";
import FAQSection from "../components/sections/FAQSection";
import ContactSection from "../components/sections/ContactSection";
import Footer from "../components/sections/Footer";
import { faqs } from "../lib/data";
import { INSTAGRAM_URL, SITE_URL } from "../lib/config";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Trio Bites",
      url: SITE_URL,
      logo: `${SITE_URL}/images/product.webp`,
      sameAs: [INSTAGRAM_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Trio Bites",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Trio Bites — Sweet Chilli Tikka Fajita Banana Chips",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#product` },
    },
    {
      "@type": "Product",
      "@id": `${SITE_URL}/#product`,
      name: "Trio Bites Sweet Chilli Tikka Fajita Banana Chips",
      description:
        "Golden banana chips with a punchy Sweet Chilli Tikka Fajita seasoning.",
      image: `${SITE_URL}/images/product.webp`,
      brand: { "@id": `${SITE_URL}/#organization` },
      category: "Banana chips",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map(([name, acceptedAnswer]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: {
          "@type": "Answer",
          text: acceptedAnswer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main>
        <HeroSection />
        <Marquee />
        <ReelsShowcase />
        <FlavourSection />
        <StorySection />
        <QuoteSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
