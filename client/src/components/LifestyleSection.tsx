import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Flower2, Sun, Coffee } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import lifstyle1 from "@assets/LifeStyle/lifstyle1.jpg";
import lifstyle2 from "@assets/LifeStyle/lifstyle2.jpg";
import lifstyle3 from "@assets/LifeStyle/lifstyle3.jpg";

type LifestyleItem = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: typeof Flower2;
};

const lifestyleItems: LifestyleItem[] = [
  {
    id: 1,
    title: "Promenade au jardin",
    subtitle: "Instant personnel",
    description:
      "Un moment calme en plein air, entre nature, lumiere et presence simple.",
    image: lifstyle1,
    icon: Coffee,
  },
  {
    id: 2,
    title: "Moments partages",
    subtitle: "Rencontre",
    description:
      "Une photo de groupe qui garde la chaleur des rencontres et des liens humains.",
    image: lifstyle2,
    icon: Flower2,
  },
  {
    id: 3,
    title: "Complicites culturelles",
    subtitle: "Souvenir",
    description:
      "Un souvenir collectif dans un cadre verdoyant, entre amitie, voyage et echange.",
    image: lifstyle3,
    icon: Sun,
  },
];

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
            Des instants personnels et des souvenirs partages autour du voyage, de la culture et des rencontres.
          </p>
        </motion.div>

        <div className="relative px-10 md:px-14">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {lifestyleItems.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.1, duration: 0.45 }}
                    className="group h-full"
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
                        <item.icon className="w-5 h-5 text-[#d4af37]" />
                      </div>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] font-bold">
                      {item.subtitle}
                    </span>
                    <h3 className="font-serif text-3xl text-foreground mt-2 mb-3 group-hover:text-[#d4af37] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-foreground/70 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </motion.article>
                </CarouselItem>
              ))}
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
