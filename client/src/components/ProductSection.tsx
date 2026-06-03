import { motion, useInView } from "framer-motion";
import { formatEuroToDh } from "@/lib/currency";
import { Sparkles, Star, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { products } from "@/data/products";
import {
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
  homeSectionPadFirst,
  homeSectionContainer,
  homeSectionBadge,
  homeSectionTitle,
  homeSectionDescription,
  sectionCarouselContentClass,
  sectionCarouselItemClass,
  sectionCarouselCardCtaClass,
} from "@/components/sections/sectionLayout";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

/** Fiche œuvre : dimensions fixes identiques pour toutes les cartes */
const productCardClass =
  "flex h-[500px] w-full shrink-0 flex-col overflow-hidden border border-[#d4af37]/10 bg-white transition-all duration-300 hover:border-[#d4af37]/30 hover:shadow-lg";

const productImageFrameClass =
  "relative flex h-[220px] w-full shrink-0 items-center justify-center overflow-hidden bg-[#faf8f5] p-3";

const productBodyClass =
  "flex h-[280px] w-full shrink-0 flex-col gap-2 p-4 text-center sm:gap-3 sm:p-5";

const productTitleClass =
  "min-h-[3.25rem] shrink-0 font-serif text-lg leading-snug text-foreground line-clamp-2 sm:text-xl";

export function ProductSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section
      id="products"
      className={`${homeSectionClass} ${homeSectionPadFirst}`}
      ref={ref}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute top-20 left-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-[100px]" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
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

          <span className={homeSectionBadge}>Collection Exclusive</span>

          <h2 className={homeSectionTitle}>
            Œuvres & <span className="text-gold-gradient">Services</span>
          </h2>

          <p className={homeSectionDescription}>
            Des créations uniques pour les amoureux des mots,
            <span className="text-[#d4af37]"> façonnées avec passion et élégance.</span>
          </p>
        </motion.div>

        <div className={sectionCarouselShellClass}>
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className={sectionCarouselContentClass}>
              {products.map((product, index) => (
                <CarouselItem key={product.id} className={sectionCarouselItemClass}>
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className="h-[500px] w-full"
                  >
                    <SectionDetailCardLink
                      href={`/products/${product.id}`}
                      className="block h-full w-full"
                    >
                      <div className={productCardClass}>
                        <div className={productImageFrameClass}>
                          <img
                            src={product.image}
                            alt={product.title}
                            className="h-[190px] w-auto max-w-[92%] object-contain"
                            loading="lazy"
                          />
                          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-[#b8860b] via-[#d4af37] to-[#b8860b] text-white text-[10px] uppercase tracking-wider font-bold shadow-lg shadow-[#d4af37]/30">
                            <Star className="w-3 h-3 fill-current shrink-0" />
                            {product.badge}
                          </span>
                        </div>

                        <div className={productBodyClass}>
                          <span className="inline-flex shrink-0 items-center justify-center gap-2 text-[10px] text-[#d4af37] uppercase tracking-[0.3em] font-bold">
                            <span className="w-4 h-[1px] bg-[#d4af37]/50" />
                            {product.category}
                            <span className="w-4 h-[1px] bg-[#d4af37]/50" />
                          </span>

                          <h3 className={productTitleClass}>{product.title}</h3>

                          <div className="flex shrink-0 justify-center gap-1">
                            {[...Array(product.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                            ))}
                          </div>

                          <p className="shrink-0 text-gold-gradient-static italic font-serif text-lg sm:text-xl">
                            {product.price !== null ? formatEuroToDh(product.price) : "Sur Devis"}
                          </p>

                          <DetailCardCta className={sectionCarouselCardCtaClass}>
                            En savoir plus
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
      </div>
    </section>
  );
}
