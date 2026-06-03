import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { signatureItems } from "@/data/signature";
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
  sectionCarouselCardTitle,
} from "@/components/sections/sectionLayout";

/** Mobile : pas d'étirement vertical du carousel — desktop : cartes alignées */
const signatureCarouselContentClass = "-ml-4 items-start sm:items-stretch";

const signatureCarouselItemClass =
  "flex pl-4 basis-full sm:basis-1/2 lg:basis-1/3 sm:self-stretch";

const signatureArticleClass = "group flex w-full flex-col sm:h-full";

const signatureCardClass =
  "flex h-fit w-full flex-col overflow-hidden border border-[#d4af37]/10 bg-white transition-all duration-300 hover:border-[#d4af37]/30 hover:shadow-lg sm:h-[500px]";

const signatureBodyClass =
  "flex flex-col gap-2 p-4 sm:min-h-0 sm:flex-1 sm:gap-3 sm:p-6";

const signatureDescriptionClass =
  "shrink-0 text-sm leading-relaxed text-foreground/70 line-clamp-3 sm:min-h-0 sm:flex-1 sm:text-base sm:line-clamp-2";

const signatureCtaClass = "mt-3 shrink-0 py-3 sm:mt-auto sm:py-4";

export function SignatureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="signature" className={`${homeSectionClass} ${homeSectionPad}`} ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37]/5 blur-[120px] rounded-full" />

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
            Signature
          </span>

          <h2 className={`${homeSectionTitle} text-gold-gradient`}>
            Signature
          </h2>

          <p className={homeSectionDescription}>
            Écriture sur mesure, éditions limitées et collaborations — poésie, esthétique et
            accompagnement pour vos projets les plus précieux.
          </p>
        </motion.div>

        <div className={sectionCarouselShellClass}>
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className={signatureCarouselContentClass}>
              {signatureItems.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  className={signatureCarouselItemClass}
                >
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className={signatureArticleClass}
                  >
                    <SectionDetailCardLink
                      href={`/signature/${item.id}`}
                      className="block w-full sm:flex sm:h-full sm:flex-col"
                    >
                      <div className={signatureCardClass}>
                        <SectionCarouselCardImage src={item.image} alt={item.title}>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-3 py-1 bg-[#d4af37] text-[10px] font-bold uppercase tracking-wider text-white">
                            Signature
                          </span>
                          <span className="absolute top-3 right-3 px-3 py-1 bg-black/70 text-[10px] uppercase tracking-wider text-white">
                            {item.subtitle}
                          </span>
                        </SectionCarouselCardImage>

                        <div className={signatureBodyClass}>
                          <h3 className={sectionCarouselCardTitle}>
                            {item.title}
                          </h3>

                          <p className={signatureDescriptionClass}>
                            {item.description}
                          </p>

                          <DetailCardCta className={signatureCtaClass}>Plus de détails</DetailCardCta>
                        </div>
                      </div>
                    </SectionDetailCardLink>
                  </motion.article>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className={sectionCarouselArrowPrevClass} />
            <CarouselNext className={sectionCarouselArrowNextClass} />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
