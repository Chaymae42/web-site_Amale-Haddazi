import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { lifestyleItems } from "@/data/lifestyle";
import { Coffee, Flower2, Sun } from "lucide-react";

const iconMap = { 1: Coffee, 2: Flower2, 3: Sun };

export function LifestyleSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="lifestyle" className="py-32 relative overflow-hidden" ref={ref}>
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
          className="text-center mb-20 space-y-6"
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

        <div className="relative px-10 md:px-14">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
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
                      <div className="relative aspect-[4/5] overflow-hidden mb-6 shadow-luxury">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 border border-[#d4af37]/0 group-hover:border-[#d4af37]/40 transition-colors duration-500 pointer-events-none" />
                        <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-md">
                          <Icon className="w-5 h-5 text-[#d4af37]" />
                        </div>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] font-bold">
                        {item.subtitle}
                      </span>
                      <h3 className="font-serif text-3xl text-foreground mt-2 mb-3 group-hover:text-[#d4af37] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-foreground/70 font-light leading-relaxed flex-grow mb-4">
                        {item.description}
                      </p>
                      <Button
                        asChild
                        className="btn-luxury text-white hover:text-white w-full uppercase tracking-[0.15em] rounded-none py-4 font-bold text-xs"
                      >
                        <Link href={`/lifestyle/${item.id}`}>
                          Plus de détails
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </motion.article>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            <CarouselPrevious className="left-0 border-[#d4af37]/40 text-[#d4af37] bg-white/90 hover:bg-[#d4af37]/10" />
            <CarouselNext className="right-0 border-[#d4af37]/40 text-[#d4af37] bg-white/90 hover:bg-[#d4af37]/10" />
          </Carousel>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="mt-24 luxury-divider"
        />
      </div>
    </section>
  );
}
