import { Link } from "wouter";
import type { ReactNode } from "react";

/** Toute la fiche mène à la page de détail (pas seulement le bouton) */
export function SectionDetailCardLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href}>
      <a
        className={`block h-full cursor-pointer rounded-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#d4af37]/60 ${className}`}
      >
        {children}
      </a>
    </Link>
  );
}

/** Style bouton à l'intérieur d'une fiche déjà cliquable (évite lien dans lien) */
export function DetailCardCta({
  children,
  className = "py-4",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`btn-luxury inline-flex w-full items-center justify-center gap-2 uppercase tracking-[0.15em] rounded-none font-bold text-xs text-white ${className}`}
    >
      {children}
    </span>
  );
}
