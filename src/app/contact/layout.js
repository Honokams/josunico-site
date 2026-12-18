export const metadata = {
  title: "Contact et demande de devis",
  description:
    "Contactez JOSUNICO SARL à Lubumbashi pour présenter votre projet, demander des informations ou préparer une demande de devis.",
  alternates: { canonical: "/contact" },
  twitter: {
    card: "summary_large_image",
    title: "Contactez JOSUNICO | JOSUNICO",
    description: "Échangez avec l’équipe JOSUNICO au sujet de vos besoins professionnels et de vos projets.",
    images: ["/images/hero/josunico-hero.png"],
  },
  openGraph: {
    type: "website",
    locale: "fr_CD",
    siteName: "JOSUNICO",
    title: "Contactez JOSUNICO",
    description: "Échangez avec l’équipe JOSUNICO au sujet de vos besoins professionnels et de vos projets.",
    url: "/contact",
    images: ["/images/hero/josunico-hero.png"],
  },
};

export default function ContactLayout({ children }) {
  return children;
}
