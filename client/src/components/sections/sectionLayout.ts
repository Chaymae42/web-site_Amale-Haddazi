/** Espacements harmonisés entre sections (comme Œuvres / transition Hero) */

export const homeSectionClass =
  "relative overflow-hidden scroll-mt-24 border-t border-[#d4af37]/10 first:border-t-0";

/** Première section sous le Hero */
export const homeSectionPadFirst = "pt-16 pb-10 sm:pt-20 sm:pb-12 md:pt-24 md:pb-14";

/** Sections suivantes — moins d'espace entre blocs */
export const homeSectionPad = "pt-12 pb-10 sm:pt-14 sm:pb-12 md:pt-20 md:pb-14";

export const homeSectionContainer = "container mx-auto px-4 sm:px-6 relative z-10";

export const homeSectionHeader =
  "text-center mb-8 md:mb-12 space-y-3 md:space-y-5";

export const homeSectionBadge =
  "inline-block px-3 py-1 sm:px-4 text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[#d4af37] border border-[#d4af37]/30 rounded-full bg-[#d4af37]/5";

export const homeSectionTitle =
  "font-serif text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-foreground leading-tight";

export const homeSectionDescription =
  "text-muted-foreground max-w-xl mx-auto font-light text-base sm:text-lg tracking-wide px-1";

/** Corps de carte carousel — flex-1 pour pousser le CTA en bas */
export const sectionCarouselCardBody =
  "flex min-h-0 flex-1 flex-col gap-3 p-4 sm:gap-4 sm:p-6";

export const sectionCarouselCardTitle =
  "font-serif text-xl sm:text-2xl md:text-3xl leading-snug text-foreground transition-colors group-hover:text-[#d4af37] line-clamp-2";

/** Carte entière : hauteur fixe identique (mobile + desktop) */
export const sectionCarouselArticleClass = "group flex h-full flex-col";

export const sectionCarouselCardShellClass =
  "flex h-[500px] flex-col overflow-hidden border border-[#d4af37]/10 bg-white transition-all duration-300 hover:border-[#d4af37]/30 hover:shadow-lg";

/** Bouton détail toujours aligné en bas de la carte */
export const sectionCarouselCardCtaClass = "mt-auto shrink-0 py-4";

/** Texte descriptif tronqué — même hauteur visuelle entre cartes */
export const sectionCarouselCardDescriptionClass =
  "line-clamp-2 min-h-0 flex-1 text-sm leading-relaxed text-foreground/70 sm:text-base";

export const sectionCarouselCardDescriptionMutedClass =
  "line-clamp-2 min-h-0 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base";

/** Date / lieu — hauteur fixe pour aligner les cartes événements */
export const sectionCarouselCardMetaClass =
  "flex h-14 shrink-0 flex-col justify-center gap-1.5 text-sm text-muted-foreground";

export const sectionCarouselCardMetaLineClass = "flex items-center gap-2 line-clamp-1";

/** Gouttières carousel identiques + étirement vertical des slides */
export const sectionCarouselContentClass = "-ml-4 items-stretch";

export const sectionCarouselItemClass =
  "flex pl-4 basis-full self-stretch sm:basis-1/2 lg:basis-1/3";

export const sectionCarouselItemWideClass =
  "flex pl-4 basis-full self-stretch md:basis-1/2";

