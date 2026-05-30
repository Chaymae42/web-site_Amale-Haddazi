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

type RelatedItemsCarouselProps = {
  items: RelatedItem[];
  imageClassName?: string;
};

export function RelatedItemsCarousel({
  items,
  imageClassName = "object-cover",
}: RelatedItemsCarouselProps) {
  if (items.length === 0) return null;

  return (
    <div className="relative px-10 md:px-14">
      <Carousel opts={{ align: "start", loop: items.length > 3 }} className="w-full">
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
                  <a className="block bg-white border border-[#d4af37]/10 overflow-hidden hover:border-[#d4af37]/30 hover:shadow-lg transition-all duration-300 h-full">
                    <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${imageClassName}`}
                      />
                      {item.category && (
                        <span className="absolute top-3 left-3 px-2 py-1 bg-[#d4af37] text-white text-[10px] uppercase tracking-wider">
                          {item.category}
                        </span>
                      )}
                    </div>
                    <div className="p-5 space-y-2">
                      <h3 className="font-serif text-lg text-foreground group-hover:text-[#d4af37] transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      {item.date && (
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
                          {item.date}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-foreground/60 group-hover:text-[#d4af37] transition-colors pt-2">
                        Voir le détail
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
            <CarouselPrevious className="left-0 border-[#d4af37]/40 text-[#d4af37] bg-white/90 hover:bg-[#d4af37]/10" />
            <CarouselNext className="right-0 border-[#d4af37]/40 text-[#d4af37] bg-white/90 hover:bg-[#d4af37]/10" />
          </>
        )}
      </Carousel>
    </div>
  );
}
