import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { lifestyleItems } from "@/data/lifestyle";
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
import { Coffee, Flower2, Sun } from "lucide-react";

const iconMap = { 1: Coffee, 2: Flower2, 3: Sun };

export function LifestyleSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="lifestyle" className={`${homeSectionClass} ${homeSectionPad}`} ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#f8f5f0]/80 to-background" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d4af37'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/svg%3E")`,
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
            Art de vivre
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight">
            Moments & <span className="text-gold-gradient italic">Rencontres</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-light text-lg tracking-wide">
            Des instants personnels et des souvenirs partagés autour du voyage, de la culture et des rencontres.
          </p>
        </motion.div>

        <div className={sectionCarouselShellClass}>
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {lifestyleItems.map((item, index) => {
                const Icon = iconMap[item.id as keyof typeof iconMap] ?? Sparkles;
                return (
                  <CarouselItem
                    key={item.id}
                    className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                  >
                    <motion.article
                      initial={{ opacity: 0, y: 50 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.1, duration: 0.45 }}
                      className="group h-full flex flex-col"
                    >
                      <SectionDetailCardLink href={`/lifestyle/${item.id}`}>
                        <div className="flex h-full flex-col">
                          <SectionCarouselCardImage
                            src={item.image}
                            alt={item.title}
                            aspectClassName="aspect-[4/5]"
                            className="mb-6 shadow-luxury"
                          >
                            <div className="pointer-events-none absolute inset-0 border border-[#d4af37]/0 transition-colors duration-500 group-hover:border-[#d4af37]/40" />
                            <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-md">
                              <Icon className="h-5 w-5 text-[#d4af37]" />
                            </div>
                          </SectionCarouselCardImage>
                          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d4af37]">
                            {item.subtitle}
                          </span>
                          <h3 className="mb-3 mt-2 font-serif text-3xl text-foreground transition-colors group-hover:text-[#d4af37]">
                            {item.title}
                          </h3>
                          <p className="mb-4 flex-grow font-light leading-relaxed text-foreground/70">
                            {item.description}
                          </p>
                          <DetailCardCta>
                            Plus de détails
                            <ArrowRight className="h-4 w-4" />
                          </DetailCardCta>
                        </div>
                      </SectionDetailCardLink>
                    </motion.article>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            <CarouselPrevious className={sectionCarouselArrowPrevClass} />
            <CarouselNext className={sectionCarouselArrowNextClass} />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
