import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, ChevronDown } from "lucide-react";
import heroBg from "@assets/d24a7c96-1737-4261-91df-accb1d6bb90e_1765987299926.jpg";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const scrollToProducts = () => {
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-black">
      {/* Background with Parallax */}
      <motion.div style={{ scale }} className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </motion.div>

      {/* Golden Particles - Reduced */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#d4af37]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 1.5,
              repeat: Infinity,
              delay: Math.random() * 1.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Decorative Circles - Hidden on mobile */}
      <motion.div 
        className="absolute top-24 left-8 w-24 h-24 border border-[#d4af37]/15 rounded-full hidden md:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute bottom-32 right-12 w-36 h-36 border border-[#d4af37]/10 rounded-full hidden lg:block"
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      />

      {/* Main Content */}
      <motion.div style={{ y, opacity }} className="container relative z-10 px-4 sm:px-6 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="space-y-6"
        >
          {/* Decorative Line */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05, duration: 0.35 }}
            className="flex items-center justify-center gap-3"
          >
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
          </motion.div>
          
          {/* Main Title - Compact */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.5 }}
          >
            <h1 className="font-serif text-white leading-[1.15]">
              <span className="text-gold-gradient text-3xl sm:text-4xl md:text-5xl lg:text-6xl">"Les mots sont </span>
              <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">les ombres des </span>
              <span className="italic font-light text-white/90 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">géants invisibles"</span>
            </h1>
          </motion.div>
          
          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-white/80 max-w-lg mx-auto font-light leading-relaxed"
          >
            Plongez dans un univers où chaque mot est pesé, chaque silence écouté.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.5 }}
            className="pt-4 flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <Button 
              onClick={scrollToProducts}
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-[#b8860b] via-[#d4af37] to-[#b8860b] text-white hover:opacity-90 rounded-none px-8 py-5 text-xs sm:text-sm tracking-[0.15em] uppercase font-bold shadow-lg shadow-[#d4af37]/20 transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Découvrir
            </Button>
            <Button 
              onClick={scrollToContact}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white hover:text-black rounded-none px-8 py-5 text-xs sm:text-sm tracking-[0.15em] uppercase transition-all duration-300"
            >
              Me Contacter
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
