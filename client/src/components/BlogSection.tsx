import { motion, useInView } from "framer-motion";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";
import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { articles } from "@/data/articles";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function BlogSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 100px 0px" });

  return (
    <section id="writings" className="py-20 sm:py-32 relative overflow-hidden bg-background" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="text-center mb-12 sm:mb-16 space-y-4"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
            <BookOpen className="w-4 h-4 text-[#d4af37]" />
            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground">
            Écrits & <span className="text-gold-gradient italic">Réflexions</span>
          </h2>

          <p className="text-foreground/70 font-light text-base sm:text-lg max-w-lg mx-auto">
            Explorez nos poèmes et écrits sur la littérature et l'art.
          </p>
        </motion.div>

        <div className="relative px-10 md:px-14">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {articles.map((article, index) => (
                <CarouselItem
                  key={article.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className="group h-full"
                  >
                    <div className="bg-white border border-[#d4af37]/10 overflow-hidden h-full flex flex-col hover:border-[#d4af37]/30 hover:shadow-lg transition-all duration-300">
                      <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute top-3 left-3 px-3 py-1 bg-[#d4af37] text-white text-xs uppercase tracking-wider font-semibold">
                          {article.category}
                        </span>
                      </div>

                      <div className="p-6 flex flex-col flex-grow space-y-3">
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 text-[#d4af37]" />
                          {article.date}
                        </div>

                        <h3 className="font-serif text-2xl text-foreground leading-snug group-hover:text-[#d4af37] transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-muted-foreground text-base leading-relaxed flex-grow line-clamp-3">
                          {article.excerpt}
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-[#d4af37]/10">
                          <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            {article.readTime}
                          </span>
                        </div>

                        <Button
                          asChild
                          className="btn-luxury text-white hover:text-white w-full uppercase tracking-[0.15em] rounded-none py-4 font-bold text-xs"
                        >
                          <Link href={`/articles/${article.id}`}>
                            Lire le poème
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </motion.article>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="left-0 border-[#d4af37]/40 text-[#d4af37] bg-white/90 hover:bg-[#d4af37]/10" />
            <CarouselNext className="right-0 border-[#d4af37]/40 text-[#d4af37] bg-white/90 hover:bg-[#d4af37]/10" />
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

        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="mt-16 luxury-divider"
        />
      </div>
    </section>
  );
}
