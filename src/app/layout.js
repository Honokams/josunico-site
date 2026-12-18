import "./globals.css";
import { Montserrat, Nunito_Sans } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const nunitoSans = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito-sans", display: "swap" });

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

import { LanguageProvider } from "@/context/LanguageContext";

export const metadata = {
  metadataBase: new URL("https://josunico.com"),
  title: {
    default: "JOSUNICO | Bâtir, Accompagner et Innover",
    template: "%s | JOSUNICO",
  },
  description:
    "JOSUNICO SARL est une entreprise multiservices basée à Lubumbashi, en République démocratique du Congo. Construction, génie civil, forage, logistique, informatique et fournitures professionnelles.",
  applicationName: "JOSUNICO",
  authors: [{ name: "JOSUNICO SARL" }],
  creator: "JOSUNICO SARL",
  publisher: "JOSUNICO SARL",
  keywords: [
    "JOSUNICO",
    "entreprise multiservices",
    "Lubumbashi",
    "RDC",
    "génie civil",
    "construction",
    "forage",
    "logistique",
    "support informatique",
    "fournitures professionnelles",
  ],
  openGraph: {
    type: "website",
    locale: "fr_CD",
    siteName: "JOSUNICO",
    title: "JOSUNICO | Bâtir, Accompagner et Innover",
    description:
      "Entreprise multiservices basée à Lubumbashi, en RDC, au service des projets de construction, d'ingénierie, de logistique, de technologie et d'approvisionnement.",
    url: "https://josunico.com",
    images: [
      {
        url: "/images/hero/josunico-hero.png",
        width: 1774,
        height: 887,
        alt: "JOSUNICO — Bâtir, Accompagner et Innover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JOSUNICO | Bâtir, Accompagner et Innover",
    description:
      "Entreprise multiservices basée à Lubumbashi, en République démocratique du Congo.",
    images: ["/images/hero/josunico-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${nunitoSans.variable}`} suppressHydrationWarning>
      <body className={`${nunitoSans.className} font-sans antialiased bg-gray-50 text-gray-900 flex flex-col min-h-screen`}>
        <LanguageProvider>
          <Header />

          <div className="flex-grow">
            {children}
          </div>

          <Footer />

          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
