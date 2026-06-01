import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "wouter";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { RelatedItem } from "./DetailPageLayout";
import {
  carouselArrowNextClass,
  carouselArrowPrevClass,
  carouselOuterShellClass,
} from "@/components/detail/carouselArrows";

type RelatedItemsCarouselProps = {
  items: RelatedItem[];
};

export function RelatedItemsCarousel({ items }: RelatedItemsCarouselProps) {
  if (items.length === 0) return null;

  return (
    <div className={carouselOuterShellClass}>
      <Carousel
        opts={{ align: "center", loop: items.length > 1 }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {items.map((item, index) => (
            <CarouselItem
              key={item.id}
              className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
            >
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="group h-full"
              >
                <Link href={item.href}>
                  <a className="flex h-full flex-col overflow-hidden border border-[#d4af37]/10 bg-white transition-all duration-300 hover:border-[#d4af37]/30 hover:shadow-lg">
                    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#faf8f5] p-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      {item.category && (
                        <span className="absolute top-3 left-3 bg-[#d4af37] px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white">
                          {item.category}
                        </span>
                      )}
                    </div>
                    <div className="space-y-2 p-5">
                      <h3 className="font-serif text-lg text-foreground line-clamp-2 transition-colors group-hover:text-[#d4af37]">
                        {item.title}
                      </h3>
                      {item.date && (
                        <p className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5 text-[#d4af37]" />
                          {item.date}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1 pt-2 text-xs uppercase tracking-wider text-foreground/60 transition-colors group-hover:text-[#d4af37]">
                        Voir le détail
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </a>
                </Link>
              </motion.article>
            </CarouselItem>
          ))}
        </CarouselContent>

        {items.length > 1 && (
          <>
            <CarouselPrevious className={carouselArrowPrevClass} />
            <CarouselNext className={carouselArrowNextClass} />
          </>
        )}
      </Carousel>
    </div>
  );
}
