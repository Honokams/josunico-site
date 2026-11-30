
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import "./josunico-motion.css";

export default function MobileHeroCarousel() {
  const { t, language } = useLanguage();
  const isFrench = language === "fr";

  return (
    <div className="relative overflow-hidden bg-[#061D3C]">

      {/* IMAGE PRINCIPALE MOBILE */}
      <div className="relative aspect-[2/1] w-full overflow-hidden">
        <Image
          src="/images/hero/mobile-construction.webp"
          alt={
            isFrench
              ? "Ingénieurs JOSUNICO sur un chantier"
              : "JOSUNICO engineers on a construction site"
          }
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 1px"
          className="object-contain object-center"
        />
      </div>

      {/* BLOC DE PRÉSENTATION */}
      <div className="relative bg-[#061D3C] px-6 py-8 text-white">

        {/* LIGNE DÉCORATIVE */}
        <div
          data-jos-enter="enter"
          className="mb-4 h-[3px] w-10 rounded-full bg-[#E42C42]"
        />

        {/* INTRODUCTION */}
        <p
          data-jos-enter="enter"
          className="mb-3 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF8995]"
        >
          {isFrench
            ? "Bienvenue chez JOSUNICO"
            : "Welcome to JOSUNICO"}
        </p>

        {/* TITRE PRINCIPAL */}
        <h2
          data-jos-enter="enter"
          data-jos-delay="100"
          className="font-heading text-[28px] font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
        >
          {isFrench
            ? "Bâtir, Accompagner et Innover."
            : "Build, Support and Innovate."}
        </h2>

        {/* DESCRIPTION */}
        <p
          data-jos-enter="enter"
          data-jos-delay="200"
          className="mt-4 max-w-[450px] font-sans text-sm leading-7 text-[#E7EDF6] sm:text-base"
        >
          {isFrench
            ? "Une expertise diversifiée au service de votre développement et de vos projets."
            : "Diversified expertise supporting your development and your projects."}
        </p>

        {/* BOUTON NOS SERVICES */}
        <div
          data-jos-enter="enter"
          data-jos-delay="300"
        >
          <Link
            href="/services"
            className="
              mt-6 inline-flex items-center justify-center
              gap-3 rounded-md bg-[#A71930]
              px-5 py-3.5 font-heading text-[13px]
              font-semibold text-white
              transition-all duration-300
              hover:bg-[#D32945]
              active:scale-95
            "
          >
            {t.home?.mobileCarousel?.discover ??
              (isFrench
                ? "Découvrir nos services"
                : "Discover our services")}

            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </div>
  );
}
