import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Hauteur d'affiche fixe — identique entre toutes les cartes */
export const sectionCarouselCardImageClass =
  "relative flex h-[220px] w-full shrink-0 items-center justify-center overflow-hidden bg-[#faf8f5] p-3";

/** Zone image centrée dans les cartes des carousels de section (accueil) */
export function SectionCarouselCardImage({
  src,
  alt,
  className = "",
  children,
}: {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn(sectionCarouselCardImageClass, className)}>
      <img
        src={src}
        alt={alt}
        className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      {children}
    </div>
  );
}

export {
  carouselArrowNextClass as sectionCarouselArrowNextClass,
  carouselArrowPrevClass as sectionCarouselArrowPrevClass,
  carouselOuterShellClass as sectionCarouselShellClass,
} from "@/components/detail/carouselArrows";
