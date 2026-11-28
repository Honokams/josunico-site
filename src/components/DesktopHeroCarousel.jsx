
import Image from "next/image";

export default function DesktopHeroCarousel() {
  return (
    <div
      className="
        pointer-events-none absolute inset-0
        hidden overflow-hidden lg:block
      "
    >
      {/* IMAGE PRINCIPALE DU HERO */}
      <Image
        src="/images/hero/josunico-hero.png"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 100vw, 1px"
        className="object-cover object-top"
      />

      {/* DÉGRADÉ POUR LA LISIBILITÉ DES TEXTES */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0
          bg-gradient-to-r
          from-[#092D5A]/70
          via-[#092D5A]/35
          to-transparent
        "
      />
    </div>
  );
}
