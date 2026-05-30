import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Sparkles, Quote, Feather, Heart, Award, ArrowRight } from "lucide-react";
import aboutBg from "@assets/0a3deca7-eb91-4a9b-9231-c9b4fbd592af_1765987299925.jpg";
import { useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const features = [
    { icon: Feather, label: "Poésie", desc: "L'art des mots" },
    { icon: Heart, label: "Passion", desc: "Au service de l'âme" },
    { icon: Award, label: "Excellence", desc: "Qualité artisanale" },
  ];

  return (
    <section id="about" className="py-32 lg:py-40 relative overflow-hidden" ref={ref}>
      {/* Luxury Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-white to-background" />
      
      {/* Decorative Patterns */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      
      {/* Ambient Glows */}
      <div className="absolute top-1/4 -left-[10%] w-[40%] h-[40%] bg-[#d4af37]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-[10%] w-[35%] h-[35%] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative order-2 lg:order-1"
          >
            {/* Decorative Frame Elements */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="absolute -top-8 -left-8 w-32 h-32 border-l-2 border-t-2 border-[#d4af37]/40 z-0"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.14, duration: 0.45 }}
              className="absolute -bottom-8 -right-8 w-32 h-32 border-r-2 border-b-2 border-[#d4af37]/40 z-0"
            />
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="absolute -top-4 -right-4 z-20 hidden lg:block"
            >
              <div className="glass-card-dark px-6 py-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8860b] flex items-center justify-center">
                  <Quote className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">+500</p>
                  <p className="text-white/60 text-xs">Poèmes écrits</p>
                </div>
              </div>
            </motion.div>
            
            {/* Main Image */}
            <motion.div 
              style={{ y: imageY }}
              className="relative z-10 aspect-[4/5] overflow-hidden shadow-luxury group"
            >
              {/* Golden Border */}
              <div className="absolute inset-0 border border-[#d4af37]/20 z-20 pointer-events-none" />
              <div className="absolute inset-3 border border-[#d4af37]/10 z-20 pointer-events-none" />
              
              <img 
                src={aboutBg} 
                alt="Portrait de l'auteur" 
                className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-105"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
            </motion.div>
            
            {/* Bottom Stats Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.24, duration: 0.45 }}
              className="absolute -bottom-6 left-6 right-6 z-20"
            >
              <div className="glass-card p-6 flex justify-around">
                {features.map((feature, index) => (
                  <motion.div 
                    key={feature.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.28 + index * 0.05, duration: 0.35 }}
                    className="text-center group/feature cursor-pointer"
                  >
                    <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-[#d4af37]/10 flex items-center justify-center group-hover/feature:bg-[#d4af37]/20 transition-all duration-300">
                      <feature.icon className="w-4 h-4 text-[#d4af37]" />
                    </div>
                    <p className="text-foreground text-xs font-bold tracking-wider uppercase">{feature.label}</p>
                    <p className="text-muted-foreground text-[10px]">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="space-y-10 order-1 lg:order-2"
          >
            {/* Section Label */}
            <div className="flex items-center gap-4">
              <Sparkles className="w-5 h-5 text-[#d4af37]" />
              <span className="text-[#d4af37] text-xs font-bold tracking-[0.4em] uppercase">À Propos</span>
              <div className="flex-1 h-[1px] bg-gradient-to-r from-[#d4af37]/50 to-transparent" />
            </div>
            
            {/* Main Title */}
            <div>
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-[0.95] mb-4">
                L'Âme derrière
              </h2>
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[0.95]">
                <span className="text-gold-gradient italic">les mots</span>
              </h2>
            </div>
            
            {/* Decorative Quote */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="relative pl-8 border-l-2 border-[#d4af37]/30"
            >
              <Quote className="absolute -left-3 -top-2 w-6 h-6 text-[#d4af37]/50" />
              <p className="font-serif text-xl md:text-2xl text-foreground/90 italic leading-relaxed">
                "La beauté sauvera le monde, et les mots sont nos plus belles armes de paix."
              </p>
            </motion.div>
            
            {/* Text Content */}
            <div className="space-y-6 text-foreground/80 text-lg md:text-xl font-light leading-relaxed tracking-wide">
              <p>
                <span className="text-[#d4af37] text-5xl font-serif float-left mr-4 mt-1 leading-none drop-shadow-sm">J</span>
                e suis une passionnée des lettres, une exploratrice des émotions humaines. 
                Mon travail consiste à tisser des liens entre le visible et l'invisible, 
                à travers la poésie et la prose.
              </p>
              <p>
                Chaque texte est une invitation au voyage intérieur, une pause dans le tumulte du monde. 
                Je crois fermement que <span className="text-[#d4af37] font-medium">la beauté élève l'âme</span> et 
                que les mots ont le pouvoir de transformer notre regard sur le monde.
              </p>
            </div>

            {/* Signature Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.45 }}
              className="pt-8 border-t border-[#d4af37]/20 space-y-6"
            >
              <div className="flex items-center gap-6">
                <div className="relative">
                  <span 
                    className="font-serif text-4xl md:text-5xl italic text-[#d4af37] opacity-80 hover:opacity-100 transition-opacity duration-500"
                    style={{
                      fontFamily: "'Pinyon Script', 'Dancing Script', cursive",
                      textShadow: "2px 2px 4px rgba(212, 175, 55, 0.2)"
                    }}
                  >
                    H.AMALE
                  </span>
                  <div className="absolute -bottom-1 left-0 w-full h-[1px] bg-gradient-to-r from-[#d4af37]/60 via-[#d4af37]/30 to-transparent" />
                </div>
                <div className="h-12 w-[1px] bg-[#d4af37]/30" />
                <div>
                  <p className="text-foreground font-serif text-lg">H. Amale</p>
                  <p className="text-muted-foreground text-sm tracking-wide">Auteure & Poétesse</p>
                </div>
              </div>

              <Button
                asChild
                className="btn-luxury text-white hover:text-white rounded-none px-8 py-5 uppercase tracking-[0.15em] font-bold text-xs"
              >
                <Link href="/about">
                  En savoir plus
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
