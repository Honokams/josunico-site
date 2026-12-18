import AboutContent from "@/components/AboutContent";

export const metadata = {
  title: "À propos",
  alternates: { canonical: "/a-propos" },
  twitter: {
    card: "summary_large_image",
    title: "À propos de JOSUNICO SARL",
    description: "Découvrez JOSUNICO SARL, entreprise multiservices basée à Lubumbashi, en RDC.",
    images: ["/images/hero/josunico-hero.png"],
  },
  openGraph: {
    type: "website",
    locale: "fr_CD",
    siteName: "JOSUNICO",
    title: "À propos de JOSUNICO SARL",
    description: "Découvrez JOSUNICO SARL, entreprise multiservices basée à Lubumbashi, en RDC.",
    url: "/a-propos",
    images: ["/images/hero/josunico-hero.png"],
  },
  description:
    "Découvrez JOSUNICO SARL, entreprise congolaise multiservices basée à Lubumbashi, sa mission, ses valeurs et ses engagements.",
};

export default function AboutPage() {
  return <AboutContent />;
}
