import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Images, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import gallery1 from "@assets/gallery/gallery1.jpg";
import gallery2 from "@assets/gallery/gallery2.jpg";
import gallery3 from "@assets/gallery/gallery3.jpg";
import gallery4 from "@assets/gallery/gallery4.jpg";

type GalleryItem = {
  id: number;
  title: string;
  category: string;
  image: string;
};

const galleryItems: GalleryItem[] = [
  { id: 1, title: "Rencontre litteraire", category: "Evenement", image: gallery1 },
  { id: 2, title: "Lecture au pupitre", category: "Poesie", image: gallery2 },
  { id: 3, title: "Performance poetique", category: "Festival", image: gallery3 },
  { id: 4, title: "Rencontre culturelle", category: "Rencontre", image: gallery4 },
];

export function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-white/50 to-background" />
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-[#d4af37]/5 blur-[100px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="text-center mb-16 space-y-6"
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
            Instants, coulisses et esthetique de l'univers H. Amale.
          </p>
        </motion.div>

        <div className="relative px-10 md:px-14">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {galleryItems.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    onClick={() => setSelected(item)}
                    className="relative overflow-hidden group text-left w-full h-[260px]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <span className="text-[10px] uppercase tracking-widest text-[#d4af37]">
                        {item.category}
                      </span>
                      <p className="font-serif text-xl text-white">{item.title}</p>
                    </div>
                  </motion.button>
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

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-[#d4af37]/30">
          {selected && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-[#d4af37] transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full max-h-[80vh] object-contain"
              />
              <div className="p-6 bg-black text-white">
                <p className="text-[#d4af37] text-xs uppercase tracking-widest">
                  {selected.category}
                </p>
                <p className="font-serif text-2xl">{selected.title}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
