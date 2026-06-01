import { motion, useInView } from "framer-motion";
import { Sparkles, Quote, Feather, Heart, Award, ArrowRight } from "lucide-react";
import signe1 from "@assets/Signature/signe1.jpg";
import signe6 from "@assets/Signature/signe6.jpg";
import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { homeSectionClass, homeSectionPad } from "@/components/sections/sectionLayout";

const highlights = [
  { icon: Feather, title: "Poésie", description: "L'art des mots" },
  { icon: Heart, title: "Passion", description: "Au service de l'âme" },
  { icon: Award, title: "Excellence", description: "Qualité artisanale" },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  return (
    <section id="about" className={`${homeSectionClass} ${homeSectionPad}`} ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-white to-background" />
      <div className="absolute top-1/4 -left-[10%] w-[40%] h-[40%] bg-[#d4af37]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-[10%] w-[35%] h-[35%] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="relative space-y-6"
          >
            <div className="relative aspect-[4/5] overflow-hidden shadow-luxury border border-[#d4af37]/20">
              <img
                src={signe1}
                alt="H. Amale — portrait"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 md:right-8 w-48 md:w-56 aspect-square overflow-hidden border-4 border-background shadow-xl hidden sm:block">
              <img
                src={signe6}
                alt="Détail — H. Amale"
                className="w-full h-full object-cover"
                loading="lazy"
              />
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
              <span className="text-[#d4af37] text-xs font-bold tracking-[0.4em] uppercase">À Propos</span>
              <div className="flex-1 h-[1px] bg-gradient-to-r from-[#d4af37]/50 to-transparent" />
            </div>

            <h2 className="font-serif text-5xl md:text-6xl text-foreground leading-tight">
              L'Âme derrière <span className="text-gold-gradient italic">les mots</span>
            </h2>

            <div className="relative pl-8 border-l-2 border-[#d4af37]/30">
              <Quote className="absolute -left-3 -top-2 w-6 h-6 text-[#d4af37]/50" />
              <p className="font-serif text-xl italic text-foreground/90 leading-relaxed">
                La beauté sauvera le monde, et les mots sont nos plus belles armes de paix.
              </p>
            </div>

            <p className="text-foreground/80 text-lg font-light leading-relaxed">
              Passionnée des lettres, exploratrice des émotions humaines, je tisse des liens entre le visible
              et l'invisible. Chaque texte est une invitation au voyage intérieur —{" "}
              <span className="text-[#d4af37] font-medium">la beauté élève l'âme</span> et transforme notre
              regard sur le monde.
            </p>

            <ul className="space-y-4">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.15 + i * 0.06 }}
                  >
                    <div className="flex gap-4 p-4 border border-[#d4af37]/10 bg-[#d4af37]/[0.02]">
                      <div className="w-12 h-12 shrink-0 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#d4af37]" />
                      </div>
                      <div className="flex-grow">
                        <p className="font-serif text-xl text-foreground">{item.title}</p>
                        <p className="text-muted-foreground text-sm">{item.description}</p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ul>

            <div className="pt-4 flex items-center gap-6 border-t border-[#d4af37]/20">
              <span
                className="font-serif text-4xl italic text-[#d4af37]"
                style={{ fontFamily: "'Pinyon Script', cursive" }}
              >
                H.AMALE
              </span>
              <div className="h-10 w-px bg-[#d4af37]/30" />
              <p className="text-sm text-muted-foreground uppercase tracking-widest">Auteure & Poétesse</p>
            </div>

            <Button
              asChild
              className="btn-luxury text-white hover:text-white rounded-none px-8 py-5 uppercase tracking-[0.15em] font-bold text-xs"
            >
              <Link href="/about">
                En savoir plus
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
