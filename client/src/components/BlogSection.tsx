import { motion, useInView } from "framer-motion";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";
import { useRef } from "react";
import { Link } from "wouter";
import { articles } from "@/data/articles";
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
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  homeSectionClass,
  homeSectionHeader,
  homeSectionPad,
  homeSectionContainer,
  homeSectionTitle,
  homeSectionDescription,
  sectionCarouselCardTitle,
} from "@/components/sections/sectionLayout";

/** Mobile : pas d'étirement vertical du carousel — desktop : cartes alignées */
const writingsCarouselContentClass = "-ml-4 items-start sm:items-stretch";

const writingsCarouselItemClass =
  "flex pl-4 basis-full sm:basis-1/2 lg:basis-1/3 sm:self-stretch";

const writingsArticleClass = "group flex w-full flex-col sm:h-full";

const writingsCardClass =
  "flex h-fit w-full flex-col overflow-hidden border border-[#d4af37]/10 bg-white transition-all duration-300 hover:border-[#d4af37]/30 hover:shadow-lg sm:h-[500px]";

const writingsBodyClass =
  "flex flex-col gap-2 p-4 sm:min-h-0 sm:flex-1 sm:gap-3 sm:p-6";

const writingsDescriptionClass =
  "shrink-0 text-sm leading-relaxed text-muted-foreground line-clamp-3 sm:min-h-0 sm:flex-1 sm:text-base sm:line-clamp-2";

const writingsCtaClass = "mt-3 shrink-0 py-3 sm:mt-auto sm:py-4";

export function BlogSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 100px 0px" });

  return (
    <section
      id="writings"
      className={`${homeSectionClass} ${homeSectionPad} bg-background`}
      ref={ref}
    >
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px]" />

      <div className={homeSectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className={homeSectionHeader}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
            <BookOpen className="w-4 h-4 text-[#d4af37]" />
            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
          </div>

          <h2 className={homeSectionTitle}>
            Écrits & <span className="text-gold-gradient italic">Réflexions</span>
          </h2>

          <p className={`${homeSectionDescription} max-w-lg`}>
            Explorez nos poèmes et écrits sur la littérature et l'art.
          </p>
        </motion.div>

        <div className={sectionCarouselShellClass}>
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className={writingsCarouselContentClass}>
              {articles.map((article, index) => (
                <CarouselItem
                  key={article.id}
                  className={writingsCarouselItemClass}
                >
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className={writingsArticleClass}
                  >
                    <SectionDetailCardLink
                      href={`/articles/${article.id}`}
                      className="block w-full sm:flex sm:h-full sm:flex-col"
                    >
                      <div className={writingsCardClass}>
                        <SectionCarouselCardImage src={article.image} alt={article.title}>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-3 py-1 bg-[#d4af37] text-xs font-semibold uppercase tracking-wider text-white">
                            {article.category}
                          </span>
                        </SectionCarouselCardImage>

                        <div className={writingsBodyClass}>
                          <div className="flex shrink-0 items-center justify-between gap-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="h-4 w-4 shrink-0 text-[#d4af37]" />
                              {article.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="h-4 w-4 shrink-0" />
                              {article.readTime}
                            </span>
                          </div>

                          <h3 className={sectionCarouselCardTitle}>
                            {article.title}
                          </h3>

                          <p className={writingsDescriptionClass}>
                            {article.excerpt}
                          </p>

                          <DetailCardCta className={writingsCtaClass}>
                            Lire le poème
                            <ArrowRight className="h-4 w-4" />
                          </DetailCardCta>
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

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.35 }}
          className="text-center mt-10"
        >
          <Link href="/articles">
            <a className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-foreground hover:text-[#d4af37] transition-colors border-b border-[#d4af37]/30 pb-1 cursor-pointer">
              Voir tous les écrits
              <ArrowRight className="w-4 h-4" />
            </a>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
