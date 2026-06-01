import type { ReactNode } from "react";

/** Zone image centrée dans les cartes des carousels de section (accueil) */
export function SectionCarouselCardImage({
  src,
  alt,
  aspectClassName = "aspect-[16/10]",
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
    <div
      className={`relative flex ${aspectClassName} items-center justify-center overflow-hidden bg-[#faf8f5] p-3 ${className}`}
    >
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
