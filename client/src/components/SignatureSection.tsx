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
} from "@/components/sections/sectionLayout";

export function SignatureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="signature" className={`${homeSectionClass} ${homeSectionPad}`} ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37]/5 blur-[120px] rounded-full" />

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
            Signature
          </span>

          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight">
            <span className="text-gold-gradient">Signature</span>
          </h2>

          <p className="text-muted-foreground max-w-xl mx-auto font-light text-lg tracking-wide">
            Écriture sur mesure, éditions limitées et collaborations — poésie, esthétique et
            accompagnement pour vos projets les plus précieux.
          </p>
        </motion.div>

        <div className={sectionCarouselShellClass}>
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {signatureItems.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className="group h-full"
                  >
                    <SectionDetailCardLink href={`/signature/${item.id}`}>
                      <div className="flex h-full flex-col overflow-hidden border border-[#d4af37]/10 bg-white transition-all duration-300 hover:border-[#d4af37]/30 hover:shadow-lg">
                        <SectionCarouselCardImage src={item.image} alt={item.title}>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-3 py-1 bg-[#d4af37] text-[10px] font-bold uppercase tracking-wider text-white">
                            Signature
                          </span>
                          <span className="absolute top-3 right-3 px-3 py-1 bg-black/70 text-[10px] uppercase tracking-wider text-white">
                            {item.subtitle}
                          </span>
                        </SectionCarouselCardImage>

                        <div className="flex flex-grow flex-col space-y-4 p-6">
                          <h3 className="font-serif text-2xl leading-snug text-foreground transition-colors group-hover:text-[#d4af37] md:text-3xl">
                            {item.title}
                          </h3>

                          <p className="flex-grow text-base leading-relaxed text-foreground/70">
                            {item.description}
                          </p>

                          <DetailCardCta className="py-5">Plus de détails</DetailCardCta>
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
