import { motion } from "framer-motion";
import { Sparkles, Quote, Feather, Heart, Award } from "lucide-react";
import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import signe1 from "@assets/Signature/signe1.jpg";
import signe6 from "@assets/Signature/signe6.jpg";
import { BackToSectionLink } from "@/components/detail/BackToSectionLink";

const features = [
  {
    icon: Feather,
    label: "Poésie",
    desc: "L'art des mots",
    detail: "Plus de 500 poèmes écrits, plusieurs recueils publiés et une voix reconnue sur la scène poétique marocaine et internationale.",
  },
  {
    icon: Heart,
    label: "Passion",
    desc: "Au service de l'âme",
    detail: "Une écriture née de l'émotion, de l'intime et du désir de toucher l'âme du lecteur par la beauté et la sincérité.",
  },
  {
    icon: Award,
    label: "Excellence",
    desc: "Qualité artisanale",
    detail: "Chaque création — livre, texte sur mesure ou performance — est pensée avec exigence esthétique et attention aux détails.",
  },
];

const biography = [
  "Je suis une passionnée des lettres, une exploratrice des émotions humaines. Mon travail consiste à tisser des liens entre le visible et l'invisible, à travers la poésie et la prose.",
  "Née au Maroc, j'ai grandi bercée par la richesse des lettres et la musicalité des vers. Cette sensibilité littéraire nourrit une écriture ouverte, intime et tournée vers le monde.",
  "Mes recueils — « Chapitres d'amour », « Une lettre et demie signifie », « Malgré l'obscurité », « Le murmure des nuages » et « Le chuchotement du péché » — explorent les thèmes de la lumière, de la mémoire, de l'amour et de la résistance poétique face aux épreuves de l'existence.",
  "Au-delà de l'écriture, je participe à des festivals, des lectures publiques et des rencontres culturelles au Maroc et à l'international. Starlume est l'écrin de toutes ces créations.",
];

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={signe1} alt="H. Amale — portrait" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background" />
        </div>

        <div className="container mx-auto px-6 relative z-10 pb-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
            <BackToSectionLink
              href="/#about"
              label="Retour à la section À propos"
              className="inline-flex items-center gap-2 text-white/60 hover:text-[#d4af37] transition-colors mb-10"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-1 text-[10px] uppercase tracking-[0.4em] text-[#d4af37] border border-[#d4af37]/30 rounded-full bg-[#d4af37]/10 mb-6">
              À propos
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              L'âme derrière <span className="text-gold-gradient italic">les mots</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
              H. Amale — Auteure & Poétesse. Une voix entre deux langues, entre l'intime et l'universel.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4">
                <Sparkles className="w-5 h-5 text-[#d4af37]" />
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#d4af37]/50 to-transparent" />
              </div>

              <div className="relative pl-8 border-l-2 border-[#d4af37]/30">
                <Quote className="absolute -left-3 -top-2 w-6 h-6 text-[#d4af37]/50" />
                <p className="font-serif text-xl italic text-foreground/90 leading-relaxed">
                  « La beauté sauvera le monde, et les mots sont nos plus belles armes de paix. »
                </p>
              </div>

              <div className="space-y-6">
                {biography.map((paragraph, index) => (
                  <p key={index} className="text-foreground/75 text-base md:text-lg leading-relaxed font-light">
                    {index === 0 && (
                      <span className="text-[#d4af37] text-5xl font-serif float-left mr-4 mt-1 leading-none">
                        J
                      </span>
                    )}
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <div className="relative w-full pb-10 sm:pb-12">
                <div className="relative aspect-[4/5] overflow-hidden border border-[#d4af37]/20 shadow-luxury">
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
              </div>

              {features.map((feature) => (
                <div key={feature.label} className="bg-white border border-[#d4af37]/10 p-6 flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-foreground">{feature.label}</p>
                    <p className="text-[#d4af37] text-xs uppercase tracking-wider mb-2">{feature.desc}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.detail}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </div>
  );
}
