import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { lifestyleItems } from "@/data/lifestyle";
import {
  SectionCarouselCardImage,
  sectionCarouselArrowNextClass,
  sectionCarouselArrowPrevClass,
  sectionCarouselShellClass,
} from "@/components/detail/SectionCarouselCardImage";
import {
  DetailCardCta,
  SectionDetailCardLink,
} from "@/components/detail/SectionDetailCardLink";
import {
  homeSectionClass,
  homeSectionHeader,
  homeSectionPad,
  homeSectionContainer,
  homeSectionBadge,
  homeSectionTitle,
  homeSectionDescription,
} from "@/components/sections/sectionLayout";
import { Coffee, Flower2, Sun } from "lucide-react";

const iconMap = { 1: Coffee, 2: Flower2, 3: Sun };

/** Mobile : pas d'étirement vertical du carousel — desktop : cartes alignées */
const lifestyleCarouselContentClass = "-ml-4 items-start sm:items-stretch";

const lifestyleCarouselItemClass =
  "flex pl-4 basis-full sm:basis-1/2 lg:basis-1/3 sm:self-stretch";

const lifestyleArticleClass = "group flex w-full flex-col sm:h-full";

/** Mobile : hauteur au contenu — desktop : hauteur fixe pour aligner les cartes */
const lifestyleCardClass =
  "flex h-fit w-full flex-col overflow-hidden border border-[#d4af37]/10 bg-white transition-all duration-300 hover:border-[#d4af37]/30 hover:shadow-lg sm:h-[560px]";

const lifestyleBodyClass =
  "flex flex-col gap-2 p-4 sm:min-h-0 sm:flex-1 sm:gap-3 sm:p-6";

const lifestyleDescriptionClass =
  "shrink-0 text-sm leading-relaxed text-foreground/80 sm:min-h-0 sm:flex-1 sm:text-base line-clamp-3 sm:line-clamp-2";

const lifestyleCtaClass = "mt-3 shrink-0 py-3 sm:mt-auto sm:py-4";

export function LifestyleSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="lifestyle" className={`${homeSectionClass} ${homeSectionPad}`} ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#f8f5f0]/80 to-background" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d4af37'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className={homeSectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className={homeSectionHeader}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/50" />
            <Sparkles className="w-5 h-5 text-[#d4af37]" />
            <div className="w-20 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/50" />
          </div>
          <span className={homeSectionBadge}>
            Esthétique et art de vivre
          </span>
          <h2 className={homeSectionTitle}>
            Esthétique & <span className="text-gold-gradient italic">art de vivre</span>
          </h2>
          <p className={`${homeSectionDescription} max-w-2xl`}>
            Des instants personnels et des souvenirs partagés autour du voyage, de la culture et des rencontres.
          </p>
        </motion.div>

        <div className={sectionCarouselShellClass}>
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className={lifestyleCarouselContentClass}>
              {lifestyleItems.map((item, index) => {
                const Icon = iconMap[item.id as keyof typeof iconMap] ?? Sparkles;
                return (
                  <CarouselItem
                    key={item.id}
                    className={lifestyleCarouselItemClass}
                  >
                    <motion.article
                      initial={{ opacity: 0, y: 50 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.1, duration: 0.45 }}
                      className={lifestyleArticleClass}
                    >
                      <SectionDetailCardLink
                        href={`/lifestyle/${item.id}`}
                        className="block w-full sm:flex sm:h-full sm:flex-col"
                      >
                        <div className={lifestyleCardClass}>
                          <SectionCarouselCardImage
                            src={item.image}
                            alt={item.title}
                            className="h-[190px] sm:h-[220px]"
                          >
                            <div className="pointer-events-none absolute inset-0 border border-[#d4af37]/0 transition-colors duration-500 group-hover:border-[#d4af37]/40" />
                            <div className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md sm:top-4 sm:left-4 sm:h-12 sm:w-12">
                              <Icon className="h-4 w-4 text-[#d4af37] sm:h-5 sm:w-5" />
                            </div>
                          </SectionCarouselCardImage>
                          <div className={lifestyleBodyClass}>
                            <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] text-[#d4af37] sm:tracking-[0.25em]">
                              {item.subtitle}
                            </span>
                            <h3 className="shrink-0 font-serif text-lg leading-snug text-foreground transition-colors group-hover:text-[#d4af37] line-clamp-2 sm:text-xl">
                              {item.title}
                            </h3>
                            <p className={lifestyleDescriptionClass}>
                              {item.description}
                            </p>
                            <DetailCardCta className={lifestyleCtaClass}>
                              Plus de détails
                              <ArrowRight className="h-4 w-4" />
                            </DetailCardCta>
                          </div>
                        </div>
                      </SectionDetailCardLink>
                    </motion.article>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            <CarouselPrevious className={sectionCarouselArrowPrevClass} />
            <CarouselNext className={sectionCarouselArrowNextClass} />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
