import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Images } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { galleryItems } from "@/data/gallery";
import {
  sectionCarouselArrowNextClass,
  sectionCarouselArrowPrevClass,
  sectionCarouselShellClass,
} from "@/components/detail/SectionCarouselCardImage";
import { SectionDetailCardLink } from "@/components/detail/SectionDetailCardLink";
import {
  homeSectionClass,
  homeSectionHeader,
  homeSectionPad,
} from "@/components/sections/sectionLayout";

export function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="gallery" className={`${homeSectionClass} ${homeSectionPad}`} ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-white/50 to-background" />
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-[#d4af37]/5 blur-[100px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className={homeSectionHeader}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/50" />
            <Images className="w-5 h-5 text-[#d4af37]" />
            <div className="w-20 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/50" />
          </div>
          <span className="inline-block px-4 py-1 text-[10px] uppercase tracking-[0.4em] text-[#d4af37] border border-[#d4af37]/30 rounded-full bg-[#d4af37]/5">
            Visuel
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight">
            Galerie <span className="text-gold-gradient">Starlume</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-light text-lg tracking-wide">
            Instants, coulisses et esthétique de l'univers H. Amale.
          </p>
        </motion.div>

        <div className={sectionCarouselShellClass}>
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className="-ml-4 md:-ml-6">
              {galleryItems.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  className="pl-4 md:pl-6 basis-full md:basis-1/2"
                >
                  <motion.article
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    className="group h-[520px]"
                  >
                    <SectionDetailCardLink href={`/gallery/${item.id}`} className="h-full">
                      <div className="flex h-full flex-col overflow-hidden border border-[#d4af37]/10 bg-white transition-all duration-300 hover:border-[#d4af37]/30 hover:shadow-lg">
                        <div className="flex h-[400px] shrink-0 items-center justify-center bg-[#faf8f5] p-4 md:h-[420px] md:p-5">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex h-[120px] shrink-0 flex-col justify-center border-t border-[#d4af37]/10 bg-white px-4 md:px-5">
                          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#d4af37]">
                            {item.category}
                          </span>
                          <p className="mt-1 line-clamp-2 font-serif text-lg leading-snug text-foreground md:text-xl">
                            {item.title}
                          </p>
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
