import { motion, useInView } from "framer-motion";
import { formatEuroToDh } from "@/lib/currency";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Sparkles, Star, ArrowRight } from "lucide-react";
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
} from "@/components/sections/sectionLayout";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function ProductSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  const handleWhatsApp = (productTitle: string) => {
    const message = `Bonjour, je souhaite commander l'œuvre : ${productTitle}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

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

      <div className="container mx-auto px-6 relative z-10">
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

          <span className="inline-block px-4 py-1 text-[10px] uppercase tracking-[0.4em] text-[#d4af37] border border-[#d4af37]/30 rounded-full bg-[#d4af37]/5">
            Collection Exclusive
          </span>

          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight">
            Œuvres & <span className="text-gold-gradient">Services</span>
          </h2>

          <p className="text-muted-foreground max-w-xl mx-auto font-light text-lg tracking-wide">
            Des créations uniques pour les amoureux des mots,
            <span className="text-[#d4af37]"> façonnées avec passion et élégance.</span>
          </p>
        </motion.div>

        <div className={`${sectionCarouselShellClass} pt-2 pb-2`}>
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {products.map((product, index) => (
                <CarouselItem
                  key={product.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className="group h-full"
                  >
                    <SectionDetailCardLink href={`/products/${product.id}`}>
                      <div className="relative h-full">
                      <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-white shadow-luxury group-hover:shadow-luxury-hover transition-all duration-400 border border-[#d4af37]/10 group-hover:border-[#d4af37]/30">
                        <motion.span
                          initial={{ opacity: 0, scale: 0 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: index * 0.06 + 0.12, duration: 0.3 }}
                          className="absolute top-3 left-3 z-20 inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-[#b8860b] via-[#d4af37] to-[#b8860b] text-white text-[10px] uppercase tracking-wider font-bold shadow-lg shadow-[#d4af37]/30"
                        >
                          <Star className="w-3 h-3 fill-current shrink-0" />
                          {product.badge}
                        </motion.span>

                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#d4af37]/30 transition-all duration-500 z-10 pointer-events-none" />
                        <div className="w-full h-full overflow-hidden p-3">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-contain transition-all duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
                        <div className="absolute inset-0 flex items-end justify-center pb-6 opacity-0 transition-all duration-500 group-hover:opacity-100">
                          <Button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleWhatsApp(product.title);
                            }}
                            className="relative z-20 btn-luxury transform translate-y-8 text-white transition-all duration-350 group-hover:translate-y-0 hover:text-white rounded-none px-8 py-5 text-xs font-bold uppercase tracking-[0.2em]"
                          >
                            <ShoppingBag className="mr-2 h-4 w-4" />
                            Commander
                          </Button>
                        </div>
                      </div>

                      <div className="text-center space-y-3 px-2">
                        <span className="inline-flex items-center gap-2 text-[10px] text-[#d4af37] uppercase tracking-[0.3em] font-bold">
                          <span className="w-4 h-[1px] bg-[#d4af37]/50" />
                          {product.category}
                          <span className="w-4 h-[1px] bg-[#d4af37]/50" />
                        </span>

                        <h3 className="font-serif text-2xl md:text-3xl text-foreground group-hover:text-[#d4af37] transition-colors leading-snug">
                          {product.title}
                        </h3>

                        <div className="flex justify-center gap-1">
                          {[...Array(product.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                          ))}
                        </div>

                        <p className="text-sm text-foreground/70 leading-relaxed font-light line-clamp-2">
                          {product.description}
                        </p>

                        <p className="text-gold-gradient-static italic font-serif text-xl">
                          {product.price !== null ? formatEuroToDh(product.price) : "Sur Devis"}
                        </p>

                        <DetailCardCta>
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
