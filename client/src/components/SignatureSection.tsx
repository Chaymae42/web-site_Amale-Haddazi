import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, PenLine, Gem, Handshake, Quote, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import signe1 from "@assets/Signature/signe1.jpg";
import signe6 from "@assets/Signature/signe6.jpg";
import { signatureItems } from "@/data/signature";

const icons = [PenLine, Gem, Handshake];

export function SignatureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  const handleContact = () => {
    const message = "Bonjour, je souhaite en savoir plus sur la ligne Signature Starlume.";
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="signature" className="py-32 lg:py-40 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37]/5 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="relative space-y-6"
          >
            <div className="relative aspect-[4/5] overflow-hidden shadow-luxury border border-[#d4af37]/20">
              <img src={signe1} alt="Ligne signature Starlume" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-8 -right-4 md:right-8 w-48 md:w-56 aspect-square overflow-hidden border-4 border-background shadow-xl hidden sm:block">
              <img src={signe6} alt="Détail signature" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <Sparkles className="w-5 h-5 text-[#d4af37]" />
              <span className="text-[#d4af37] text-xs font-bold tracking-[0.4em] uppercase">Signature</span>
              <div className="flex-1 h-[1px] bg-gradient-to-r from-[#d4af37]/50 to-transparent" />
            </div>

            <h2 className="font-serif text-5xl md:text-6xl text-foreground leading-tight">
              L'art d'une <span className="text-gold-gradient italic">signature</span>
            </h2>

            <div className="relative pl-8 border-l-2 border-[#d4af37]/30">
              <Quote className="absolute -left-3 -top-2 w-6 h-6 text-[#d4af37]/50" />
              <p className="font-serif text-xl italic text-foreground/90 leading-relaxed">
                Chaque création porte une empreinte : élégance, rareté et sens.
              </p>
            </div>

            <p className="text-foreground/80 text-lg font-light leading-relaxed">
              La ligne <span className="text-[#d4af37] font-medium">Signature Starlume</span> réunit
              poésie, esthétique et accompagnement sur mesure pour vos projets les plus précieux.
            </p>

            <ul className="space-y-4">
              {signatureItems.map((item, i) => {
                const Icon = icons[i] ?? PenLine;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.15 + i * 0.06 }}
                  >
                    <Link href={`/signature/${item.id}`}>
                      <a className="flex gap-4 p-4 border border-[#d4af37]/10 hover:border-[#d4af37]/30 hover:bg-[#d4af37]/5 transition-all group">
                        <div className="w-12 h-12 shrink-0 rounded-full bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
                          <Icon className="w-5 h-5 text-[#d4af37]" />
                        </div>
                        <div className="flex-grow">
                          <p className="font-serif text-xl text-foreground group-hover:text-[#d4af37] transition-colors">{item.title}</p>
                          <p className="text-muted-foreground text-sm">{item.description}</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 self-center" />
                      </a>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="pt-4 flex items-center gap-6 border-t border-[#d4af37]/20">
              <span className="font-serif text-4xl italic text-[#d4af37]" style={{ fontFamily: "'Pinyon Script', cursive" }}>
                H.AMALE
              </span>
              <div className="h-10 w-px bg-[#d4af37]/30" />
              <p className="text-sm text-muted-foreground uppercase tracking-widest">Ligne exclusive</p>
            </div>

            <Button
              onClick={handleContact}
              className="btn-luxury text-white hover:text-white rounded-none px-8 py-5 uppercase tracking-[0.15em] font-bold text-xs"
            >
              Demander un devis
            </Button>
          </motion.div>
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
