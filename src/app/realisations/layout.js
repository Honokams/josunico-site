export const metadata = {
  title: "Galerie et secteurs d’activité",
  description:
    "Consultez la galerie illustrative de JOSUNICO et découvrez les secteurs dans lesquels l’entreprise propose ses services.",
  alternates: { canonical: "/realisations" },
  twitter: {
    card: "summary_large_image",
    title: "Galerie JOSUNICO | JOSUNICO",
    description: "Une galerie d’images illustrant les secteurs d’activité de JOSUNICO.",
    images: ["/images/hero/josunico-hero.png"],
  },
  openGraph: {
    type: "website",
    locale: "fr_CD",
    siteName: "JOSUNICO",
    title: "Galerie JOSUNICO",
    description: "Une galerie d’images illustrant les secteurs d’activité de JOSUNICO. Les réalisations officielles sont à confirmer avec l’entreprise.",
    url: "/realisations",
    images: ["/images/hero/josunico-hero.png"],
  },
};

export default function RealisationsLayout({ children }) {
  return children;
}
