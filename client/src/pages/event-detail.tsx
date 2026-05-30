import { motion } from "framer-motion";
import {
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  Mic2,
  Sparkles,
  Users,
  Globe,
  Building2,
} from "lucide-react";
import { useRoute } from "wouter";
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { getEventById, getOtherEvents } from "@/data/events";
import { RelatedItemsCarousel } from "@/components/detail/RelatedItemsCarousel";
import { BackToSectionLink } from "@/components/detail/BackToSectionLink";
import NotFound from "@/pages/not-found";

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white border border-[#d4af37]/10 p-5 space-y-2 hover:border-[#d4af37]/25 transition-colors">
      <div className="flex items-center gap-2 text-[#d4af37]">
        <Icon className="w-4 h-4" />
        <span className="text-[10px] uppercase tracking-[0.25em] font-semibold">{label}</span>
      </div>
      <p className="text-foreground text-sm leading-relaxed">{value}</p>
    </div>
  );
}

export default function EventDetail() {
  const [, params] = useRoute("/events/:id");
  const eventId = Number(params?.id);
  const event = getEventById(eventId);
  const otherEvents = getOtherEvents(eventId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [eventId]);

  if (!event) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background" />
        </div>

        <div className="container mx-auto px-6 relative z-10 pb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BackToSectionLink
              href="/#events"
              label="Retour aux événements"
              className="inline-flex items-center gap-2 text-white/60 hover:text-[#d4af37] transition-colors mb-10"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-[#d4af37] text-white text-[10px] uppercase tracking-wider font-bold">
                {event.type}
              </span>
              <span className="px-3 py-1 bg-white/10 text-white text-[10px] uppercase tracking-wider border border-white/20">
                {event.status}
              </span>
              <span className="px-3 py-1 bg-white/10 text-white text-[10px] uppercase tracking-wider border border-white/20">
                {event.format}
              </span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              {event.title}
            </h1>

            <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
              {event.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Infos pratiques */}
      <section className="py-12 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 -mt-8 relative z-10">
            <InfoCard icon={Calendar} label="Date" value={event.fullDate} />
            {event.time && <InfoCard icon={Clock} label="Heure" value={event.time} />}
            <InfoCard icon={MapPin} label="Lieu" value={event.location} />
            <InfoCard icon={Building2} label="Lieu précis" value={event.venue} />
            <InfoCard icon={Users} label="Organisateur" value={event.organizer} />
            <InfoCard icon={Globe} label="Format" value={event.format} />
          </div>
        </div>
      </section>

      {/* Contenu détaillé */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-2 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/50" />
                  <Sparkles className="w-5 h-5 text-[#d4af37]" />
                  <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/50" />
                </div>

                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8">
                  À propos de <span className="text-gold-gradient">cet événement</span>
                </h2>

                <div className="space-y-6">
                  {event.longDescription.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-foreground/75 text-base md:text-lg leading-relaxed font-light"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.div>

              {event.relatedWork && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="border border-[#d4af37]/20 bg-[#d4af37]/5 p-8 flex gap-5 items-start"
                >
                  <BookOpen className="w-8 h-8 text-[#d4af37] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-xl text-foreground mb-2">Œuvre associée</h3>
                    <p className="text-foreground/70 leading-relaxed">
                      Cet événement met en lumière le recueil{" "}
                      <span className="text-[#d4af37] font-medium">« {event.relatedWork} »</span>{" "}
                      d'Amale Haddazi.
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="space-y-8"
            >
              <div className="border border-[#d4af37]/10 overflow-hidden bg-white">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full aspect-[4/3] object-contain bg-black/5"
                />
              </div>

              <div className="bg-white border border-[#d4af37]/10 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Mic2 className="w-5 h-5 text-[#d4af37]" />
                  <h3 className="font-serif text-xl text-foreground">Programme</h3>
                </div>
                <ul className="space-y-4">
                  {event.highlights.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-foreground/70 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#d4af37]/10 p-6">
                <p className="text-sm text-muted-foreground leading-relaxed italic">
                  {event.details}
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Autres événements */}
      {otherEvents.length > 0 && (
        <section className="py-20 border-t border-[#d4af37]/10 relative">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                Autres <span className="text-gold-gradient">événements</span>
              </h2>
            </div>

            <RelatedItemsCarousel
              items={otherEvents.map((other) => ({
                id: other.id,
                title: other.title,
                image: other.image,
                category: other.type,
                date: other.date,
                href: `/events/${other.id}`,
              }))}
              imageClassName="object-contain"
            />
          </div>
        </section>
      )}

      <Footer />
      <FloatingActions />
    </div>
  );
}
