import { motion, useInView } from "framer-motion";
import { Sparkles, Quote, Feather, Heart, Award, ArrowRight } from "lucide-react";
import signe1 from "@assets/Signature/signe1.jpg";
import signe6 from "@assets/Signature/signe6.jpg";
import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  homeSectionClass,
  homeSectionPad,
  homeSectionContainer,
  homeSectionHeader,
  homeSectionBadge,
  homeSectionTitle,
  homeSectionDescription,
} from "@/components/sections/sectionLayout";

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

      <div className={homeSectionContainer}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className={`${homeSectionHeader} lg:hidden`}
        >
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="w-20 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/50" />
            <Sparkles className="w-5 h-5 text-[#d4af37]" />
            <div className="w-20 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/50" />
          </div>
          <span className={homeSectionBadge}>À Propos</span>
          <h2 className={homeSectionTitle}>
            L'Âme derrière <span className="text-gold-gradient italic">les mots</span>
          </h2>
          <p className={homeSectionDescription}>
            Passionnée des lettres, exploratrice des émotions humaines.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="relative w-full pb-10 sm:pb-12 lg:mx-0"
          >
            <div className="relative aspect-[4/5] overflow-hidden shadow-luxury border border-[#d4af37]/20">
              <img
                src={signe1}
                alt="H. Amale — portrait"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -right-2 w-32 aspect-square overflow-hidden border-4 border-background shadow-xl sm:-bottom-8 sm:-right-4 sm:w-48 md:right-8 md:w-56">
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
            className="space-y-6 sm:space-y-8"
          >
            <div className="hidden lg:flex items-center gap-3 sm:gap-4">
              <Sparkles className="w-5 h-5 shrink-0 text-[#d4af37]" />
              <span className="text-[#d4af37] text-[10px] sm:text-xs font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase">À Propos</span>
              <div className="flex-1 h-[1px] bg-gradient-to-r from-[#d4af37]/50 to-transparent" />
            </div>

            <h2 className={`${homeSectionTitle} hidden lg:block text-left`}>
              L'Âme derrière <span className="text-gold-gradient italic">les mots</span>
            </h2>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-[#d4af37]/30">
              <Quote className="absolute -left-3 -top-2 w-5 h-5 sm:w-6 sm:h-6 text-[#d4af37]/50" />
              <p className="font-serif text-lg sm:text-xl italic text-foreground/90 leading-relaxed">
                La beauté sauvera le monde, et les mots sont nos plus belles armes de paix.
              </p>
            </div>

            <p className="text-foreground/80 text-base sm:text-lg font-light leading-relaxed">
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
                    <div className="flex gap-3 sm:gap-4 p-3 sm:p-4 border border-[#d4af37]/10 bg-[#d4af37]/[0.02]">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#d4af37]" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="font-serif text-lg sm:text-xl text-foreground">{item.title}</p>
                        <p className="text-muted-foreground text-sm">{item.description}</p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ul>

            <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-6 border-t border-[#d4af37]/20">
              <span
                className="font-serif text-3xl sm:text-4xl italic text-[#d4af37]"
                style={{ fontFamily: "'Pinyon Script', cursive" }}
              >
                H.AMALE
              </span>
              <div className="hidden sm:block h-10 w-px bg-[#d4af37]/30" />
              <p className="text-xs sm:text-sm text-muted-foreground uppercase tracking-widest">Auteure & Poétesse</p>
            </div>

            <Button
              asChild
              className="btn-luxury w-full sm:w-auto text-white hover:text-white rounded-none px-8 py-5 uppercase tracking-[0.15em] font-bold text-xs"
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
