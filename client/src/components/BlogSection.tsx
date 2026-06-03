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
  sectionCarouselCardBody,
  sectionCarouselCardTitle,
  sectionCarouselContentClass,
  sectionCarouselItemClass,
  sectionCarouselArticleClass,
  sectionCarouselCardShellClass,
  sectionCarouselCardCtaClass,
  sectionCarouselCardDescriptionMutedClass,
} from "@/components/sections/sectionLayout";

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
            <CarouselContent className={sectionCarouselContentClass}>
              {articles.map((article, index) => (
                <CarouselItem
                  key={article.id}
                  className={sectionCarouselItemClass}
                >
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className={sectionCarouselArticleClass}
                  >
                    <SectionDetailCardLink href={`/articles/${article.id}`} className="flex h-full w-full flex-col">
                      <div className={sectionCarouselCardShellClass}>
                        <SectionCarouselCardImage src={article.image} alt={article.title}>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-3 py-1 bg-[#d4af37] text-xs font-semibold uppercase tracking-wider text-white">
                            {article.category}
                          </span>
                        </SectionCarouselCardImage>

                        <div className={sectionCarouselCardBody}>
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

                          <p className={sectionCarouselCardDescriptionMutedClass}>
                            {article.excerpt}
                          </p>

                          <DetailCardCta className={sectionCarouselCardCtaClass}>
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
