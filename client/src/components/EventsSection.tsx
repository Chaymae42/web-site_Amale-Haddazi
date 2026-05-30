import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles, Calendar, MapPin } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { events } from "@/data/events";

export function EventsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="events" className="py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-[100px]" />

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
            Agenda
          </span>

          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight">
            Événements & <span className="text-gold-gradient">Spectacles</span>
          </h2>

          <p className="text-muted-foreground max-w-xl mx-auto font-light text-lg tracking-wide">
            Lectures, scènes et rencontres où l'art des mots prend vie.
          </p>
        </motion.div>

        <div className="relative px-10 md:px-14">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {events.map((event, index) => (
                <CarouselItem
                  key={event.id}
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
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute top-3 left-3 px-3 py-1 bg-[#d4af37] text-white text-[10px] uppercase tracking-wider font-bold">
                          {event.type}
                        </span>
                        <span className="absolute top-3 right-3 px-3 py-1 bg-black/70 text-white text-[10px] uppercase tracking-wider">
                          {event.status}
                        </span>
                      </div>

                      <div className="p-6 flex flex-col flex-grow space-y-4">
                        <h3 className="font-serif text-2xl md:text-3xl text-foreground group-hover:text-[#d4af37] transition-colors leading-snug">
                          {event.title}
                        </h3>

                        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#d4af37]" />
                            {event.date}
                          </span>
                          <span className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-[#d4af37]" />
                            {event.location}
                          </span>
                        </div>

                        <p className="text-foreground/70 text-base leading-relaxed flex-grow">
                          {event.description}
                        </p>

                        <Button
                          asChild
                          className="btn-luxury text-white hover:text-white w-full uppercase tracking-[0.15em] rounded-none py-5 font-bold text-xs"
                        >
                          <Link href={`/events/${event.id}`}>Plus de détails</Link>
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
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="mt-24 luxury-divider"
        />
      </div>
    </section>
  );
}
