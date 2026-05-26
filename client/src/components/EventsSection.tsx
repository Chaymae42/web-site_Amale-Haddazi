import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Calendar, MapPin } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import event1 from "@assets/Events/event1.jpg";
import event2 from "@assets/Events/event2.jpg";
import event3 from "@assets/Events/event3.jpg";
import event4 from "@assets/Events/event4.jpg";

type EventItem = {
  id: number;
  title: string;
  type: "Lecture" | "Spectacle" | "Salon";
  date: string;
  location: string;
  description: string;
  details: string;
  image: string;
  status: "Passé" | "À venir" | "Bientôt" | "Complet";
};

const events: EventItem[] = [
  {
    id: 1,
    title: "Le pouls de l'alphabet - Soirée poétique",
    type: "Lecture",
    date: "11 FÉV 2022",
    location: "Casablanca, Maroc",
    description: "Soirée poétique et musicale avec Amale Haddazi.",
    details:
      "Organisée par La Maison de la Poésie à Marrakech, cette rencontre a réuni lecture poétique, musique et partage avec le public. L'événement met en avant la voix d'Amale Haddazi et la présence vivante du poème sur scène.",
    image: event1,
    status: "Passé",
  },
  {
    id: 2,
    title: "Festival de Poésie de Medellín",
    type: "Spectacle",
    date: "31 AOÛT 2020",
    location: "Medellín, Colombie (en ligne)",
    description: "Participation au Festival international de poésie de Medellín.",
    details:
      "Lecture poétique dans le cadre du 30e Festival international de poésie de Medellín. La participation s'est déroulée en ligne et a inscrit l'univers d'Amale Haddazi dans une programmation internationale ouverte aux voix poétiques du monde.",
    image: event2,
    status: "Passé",
  },
  {
    id: 3,
    title: "Une soirée artistique - un défi à l'obscurité",
    type: "Salon",
    date: "22 FÉV 2018",
    location: "Dar Al Thaqafa, Beni Mellal",
    description: "Soirée artistique autour du recueil « Malgré l'obscurité ».",
    details:
      "Rencontre artistique à Dar Al Thaqafa de Beni Mellal, avec lecture, échange et signature du diwan « Malgré l'obscurité ». Le rendez-vous a eu lieu à 19h00 et a proposé un moment autour de l'écriture, de la lumière et de la résistance poétique.",
    image: event4,
    status: "Passé",
  },
  {
    id: 4,
    title: "Cérémonie de signature - Une lettre et demie",
    type: "Salon",
    date: "13 FÉV 2016",
    location: "Salon du livre, Casablanca",
    description: "Signature du recueil « Une lettre et demie signifie ».",
    details:
      "Cérémonie de signature au Salon du livre de Casablanca, au stand Fadaat. Cette rencontre a permis au public de découvrir le recueil « Une lettre et demie signifie » et d'échanger directement avec Amale Haddazi autour de son travail poétique.",
    image: event3,
    status: "Passé",
  },
];

export function EventsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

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
                          onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                          className="btn-luxury text-white hover:text-white w-full uppercase tracking-[0.15em] rounded-none py-5 font-bold text-xs"
                        >
                          {selectedEvent === event.id ? "Masquer les détails" : "Plus de détails"}
                        </Button>

                        {selectedEvent === event.id && (
                          <div className="mt-4 border-t border-[#d4af37]/20 pt-4">
                            <p className="text-sm text-foreground/70 leading-relaxed">
                              {event.details}
                            </p>
                          </div>
                        )}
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
