import { Link, useLocation } from "wouter";
import { Menu, X, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import logo from "@assets/6_1765984502369.png";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [location, setLocation] = useLocation();

  useEffect(() => {
    // Désactive la sélection sur la page articles
    if (location === "/articles") {
      setActiveSection("");
      setScrolled(false);
      return;
    }
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      // Detect active section
      const sections = ["products", "events", "gallery", "signature", "lifestyle", "writings", "about", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);

  const links = [
    { href: "#products", label: "Œuvres", id: "products" },
    { href: "#events", label: "Événements", id: "events" },
    { href: "#gallery", label: "Galerie", id: "gallery" },
    { href: "#signature", label: "Signature", id: "signature" },
    { href: "#lifestyle", label: "Art de vivre", id: "lifestyle" },
    { href: "#writings", label: "Écrits", id: "writings" },
    { href: "#about", label: "À propos", id: "about" },
    { href: "#contact", label: "Contact", id: "contact" },
  ];

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const sectionId = id.replace("#", "");
    const smoothScrollToSection = (attempt = 0) => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }

      if (attempt < 12) {
        window.setTimeout(() => smoothScrollToSection(attempt + 1), 30);
      }
    };
    
    // If we're not on home page, redirect to home with hash
    if (location !== "/") {
      setLocation("/" + id);
      // Try immediately and retry briefly while route mounts.
      smoothScrollToSection();
    } else {
      smoothScrollToSection();
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
          (location === "/articles" || scrolled)
            ? "h-20 bg-black/95 backdrop-blur-xl border-b border-[#d4af37]/20 shadow-lg shadow-black/20" 
            : "h-24 bg-gradient-to-b from-black/85 to-transparent border-b-0"
        }`}
      >
        <div className="container mx-auto px-6 h-full grid grid-cols-[auto_1fr_auto] items-center gap-4 md:gap-6 relative z-10">
          {/* Logo */}
          <Link href="/">
            <motion.a 
              className="flex items-center gap-3 group h-full"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative">
                <img 
                  src={logo} 
                  alt="Logo H.Amale Starlume" 
                  className={`w-auto object-contain origin-left -ml-1 scale-[1.2] md:scale-[1.24] transition-transform duration-500 group-hover:scale-[1.3] ${
                    scrolled ? "h-16 md:h-20" : "h-20 md:h-24"
                  }`}
                  style={{
                    filter: "drop-shadow(0 0 24px rgba(212, 175, 55, 0.45))"
                  }}
                />
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-[#d4af37]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
              </div>
            </motion.a>
          </Link>

          {/* Desktop Center Menu */}
          <div className="hidden md:flex items-center justify-center gap-10">
            {links.map((link, index) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index, duration: 0.35 }}
                onClick={() => handleScroll(link.href)}
                className={`relative text-sm uppercase tracking-[0.2em] transition-all duration-500 font-medium group ${
                  activeSection === link.id 
                    ? "text-[#d4af37]" 
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
                {/* Underline Animation */}
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#d4af37] to-[#f4d03f] transition-all duration-500 ${
                  activeSection === link.id ? "w-full" : "w-0 group-hover:w-full"
                }`} />
                {/* Dot Indicator */}
                {activeSection === link.id && (
                  <motion.span 
                    layoutId="navIndicator"
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#d4af37] rounded-full"
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Desktop CTA Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.35 }}
            className="hidden md:block"
          >
              <Button 
                className="btn-luxury text-white hover:text-white rounded-none px-7 py-4 font-bold tracking-[0.15em] uppercase text-xs relative overflow-hidden"
                onClick={() => handleScroll("#products")}
              >
              <Sparkles className="w-3 h-3 mr-2" />
              Découvrir
            </Button>
          </motion.div>

          {/* Mobile Toggle */}
          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="md:hidden w-10 h-10 flex items-center justify-center text-[#d4af37] border border-[#d4af37]/30 rounded-full hover:bg-[#d4af37]/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>

        {/* Animated Bottom Border */}
        {scrolled && (
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent"
          />
        )}
      </motion.nav>

      {/* Mobile Menu - Full Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 z-40 bg-black/98 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-10 w-32 h-32 border border-[#d4af37]/10 rounded-full" />
            <div className="absolute bottom-1/4 right-10 w-48 h-48 border border-[#d4af37]/10 rounded-full" />
            
            {/* Golden Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#d4af37]/5 blur-[100px] rounded-full" />
            
            <nav className="flex flex-col items-center gap-10">
              {links.map((link, index) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  onClick={() => handleScroll(link.href)}
                  className="font-serif text-4xl text-white hover:text-[#d4af37] transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[#d4af37] group-hover:w-full transition-all duration-500" />
                </motion.button>
              ))}
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.25, duration: 0.35 }}
                className="mt-6"
              >
                <Button 
                  className="btn-luxury text-white rounded-none px-10 py-6 font-bold tracking-[0.2em] uppercase"
                  onClick={() => handleScroll("#products")}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Découvrir
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
