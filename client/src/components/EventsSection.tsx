import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Calendar, MapPin } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { events } from "@/data/events";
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
  homeSectionContainer,
  homeSectionBadge,
  homeSectionTitle,
  homeSectionDescription,
  sectionCarouselCardBody,
  sectionCarouselCardTitle,
  sectionCarouselContentClass,
  sectionCarouselItemClass,
  sectionCarouselArticleClass,
  sectionCarouselCardShellClass,
  sectionCarouselCardCtaClass,
  sectionCarouselCardDescriptionClass,
  sectionCarouselCardMetaClass,
  sectionCarouselCardMetaLineClass,
} from "@/components/sections/sectionLayout";

export function EventsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="events" className={`${homeSectionClass} ${homeSectionPad}`} ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-[100px]" />

      <div className={homeSectionContainer}>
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

          <span className={homeSectionBadge}>
            Agenda
          </span>

          <h2 className={homeSectionTitle}>
            Événements & <span className="text-gold-gradient">Spectacles</span>
          </h2>

          <p className={homeSectionDescription}>
            Lectures, scènes et rencontres où l'art des mots prend vie.
          </p>
        </motion.div>

        <div className={sectionCarouselShellClass}>
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className={sectionCarouselContentClass}>
              {events.map((event, index) => (
                <CarouselItem
                  key={event.id}
                  className={sectionCarouselItemClass}
                >
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className={sectionCarouselArticleClass}
                  >
                    <SectionDetailCardLink href={`/events/${event.id}`} className="flex h-full w-full flex-col">
                      <div className={sectionCarouselCardShellClass}>
                        <SectionCarouselCardImage src={event.image} alt={event.title}>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-3 py-1 bg-[#d4af37] text-[10px] font-bold uppercase tracking-wider text-white">
                            {event.type}
                          </span>
                          <span className="absolute top-3 right-3 px-3 py-1 bg-black/70 text-[10px] uppercase tracking-wider text-white">
                            {event.status}
                          </span>
                        </SectionCarouselCardImage>

                        <div className={sectionCarouselCardBody}>
                          <h3 className={sectionCarouselCardTitle}>
                            {event.title}
                          </h3>

                          <div className={sectionCarouselCardMetaClass}>
                            <span className={sectionCarouselCardMetaLineClass}>
                              <Calendar className="h-4 w-4 shrink-0 text-[#d4af37]" />
                              {event.date}
                            </span>
                            <span className={sectionCarouselCardMetaLineClass}>
                              <MapPin className="h-4 w-4 shrink-0 text-[#d4af37]" />
                              {event.location}
                            </span>
                          </div>

                          <p className={sectionCarouselCardDescriptionClass}>
                            {event.description}
                          </p>

                          <DetailCardCta className={sectionCarouselCardCtaClass}>Plus de détails</DetailCardCta>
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
