export const metadata = {
  title: "Nos services",
  description:
    "Découvrez les domaines d’intervention de JOSUNICO : génie civil, construction, forage, logistique, informatique, fournitures et services complémentaires.",
  alternates: { canonical: "/services" },
  twitter: {
    card: "summary_large_image",
    title: "Nos services | JOSUNICO",
    description: "Les domaines d’expertise et les prestations de JOSUNICO à Lubumbashi, en RDC.",
    images: ["/images/hero/josunico-hero.png"],
  },
  openGraph: {
    type: "website",
    locale: "fr_CD",
    siteName: "JOSUNICO",
    title: "Nos services",
    description: "Les domaines d’expertise et les prestations de JOSUNICO à Lubumbashi, en RDC.",
    url: "/services",
    images: ["/images/hero/josunico-hero.png"],
  },
};

export default function ServicesLayout({ children }) {
  return children;
}
