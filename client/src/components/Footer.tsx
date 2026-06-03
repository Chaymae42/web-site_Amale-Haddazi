import { Button } from "@/components/ui/button";
import { Instagram, Mail, Twitter, Heart, Sparkles, Send, MapPin, Phone } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });
  const [email, setEmail] = useState("");

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Mail, href: "#", label: "Email" },
  ];

  const quickLinks = [
    { label: 'Œuvres', href: '#products' },
    { label: 'Événements', href: '#events' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Signature', href: '#signature' },
    { label: 'Esthétique et art de vivre', href: '#lifestyle' },
    { label: 'Écrits', href: '#writings' },
    { label: 'À propos', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden" ref={ref}>
      {/* Top Decorative Section with CTA */}
      <div className="relative py-24 bg-foreground text-white overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#d4af37]/10 blur-[150px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#d4af37]/5 blur-[120px] rounded-full" />
        </div>
        
        {/* Animated Stars */}
        <div className="absolute inset-0 stars-bg opacity-30" />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="text-center max-w-3xl mx-auto space-y-8"
          >
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/50" />
              <Sparkles className="w-6 h-6 text-[#d4af37]" />
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/50" />
            </div>
            
            <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
              Restons <span className="text-gold-gradient italic">connectés</span>
            </h3>
            
            <p className="text-white/70 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto">
              Recevez les dernières nouvelles, inspirations poétiques et offres exclusives directement dans votre boîte mail.
            </p>
            
            {/* Newsletter Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12, duration: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
            >
              <div className="flex-1 relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse email"
                  className="w-full px-6 py-4 bg-white/5 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#d4af37]/50 transition-all duration-500 tracking-wide"
                />
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#d4af37] to-[#f4d03f] group-focus-within:w-full transition-all duration-500" />
              </div>
              <Button 
                className="btn-luxury text-white hover:text-white px-8 py-4 uppercase tracking-[0.2em] font-bold flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                S'inscrire
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#f8f5f0] pt-24 pb-12 relative">
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />
        
        {/* Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#d4af37]/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-8 md:mb-10">
            
            {/* Brand Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08, duration: 0.45 }}
              className="md:col-span-5 space-y-4 md:space-y-5 md:-mt-3"
            >
              <div>
                <img 
                  src="/Footer%20Logo.png" 
                  alt="Logo H.Amale Starlume" 
                  className="h-32 md:h-40 w-auto object-contain -mt-3 md:-mt-4 -mb-6 md:-mb-8"
                />
              </div>
              
              <p className="text-foreground/70 leading-relaxed font-light tracking-wide text-base md:text-lg">
                Un sanctuaire pour les amoureux des mots. Poésie, littérature et art de vivre.
              </p>
              
              <blockquote className="border-l-2 border-[#d4af37]/40 pl-4 italic text-foreground/70 text-base md:text-lg">
                "La beauté est la splendeur de la vérité."
              </blockquote>
              
              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((social, i) => (
                  <motion.a 
                    key={i} 
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.35 }}
                    whileHover={{ scale: 1.1, y: -3 }}
                    className="w-12 h-12 rounded-full border border-[#d4af37]/20 flex items-center justify-center text-[#d4af37]/70 hover:bg-[#d4af37] hover:text-white hover:border-[#d4af37] transition-all duration-500 group shadow-sm hover:shadow-lg hover:shadow-[#d4af37]/20"
                    aria-label={social.label}
                  >
                    <social.icon size={18} className="transition-transform group-hover:scale-110" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12, duration: 0.45 }}
              className="md:col-span-3 space-y-8"
            >
              <div>
                <h4 className="font-serif text-xl text-foreground tracking-wide mb-2">Navigation</h4>
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#d4af37] to-transparent" />
              </div>
              
              <ul className="space-y-4">
                {quickLinks.map((item, index) => (
                  <motion.li 
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + index * 0.06, duration: 0.35 }}
                  >
                    <a 
                      href={item.href} 
                      className="text-foreground/70 hover:text-[#d4af37] transition-all duration-300 text-base uppercase tracking-[0.15em] hover:pl-2 flex items-center gap-2 group"
                    >
                      <span className="w-0 h-[1px] bg-[#d4af37] group-hover:w-4 transition-all duration-300" />
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.16, duration: 0.45 }}
              className="md:col-span-4 space-y-8"
            >
              <div>
                <h4 className="font-serif text-xl text-foreground tracking-wide mb-2">Contact</h4>
                <div className="w-12 h-[1px] bg-gradient-to-r from-[#d4af37] to-transparent" />
              </div>
              
              <div className="space-y-4">
                <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-[#d4af37] transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
                    <MapPin className="w-4 h-4 text-[#d4af37]" />
                  </div>
                  <span className="text-sm tracking-wide">Casablanca, Maroc</span>
                </a>
                <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-[#d4af37] transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
                    <Mail className="w-4 h-4 text-[#d4af37]" />
                  </div>
                  <span className="text-sm tracking-wide">contact@qasaidchir.com</span>
                </a>
                <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-[#d4af37] transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
                    <Phone className="w-4 h-4 text-[#d4af37]" />
                  </div>
                  <span className="text-sm tracking-wide">+212 6XX XXX XXX</span>
                </a>
              </div>
              
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="border-t border-[#d4af37]/10 pt-8"
          >
            <div className="flex flex-col items-center gap-2 text-center">
              <p className="text-foreground/60 text-sm uppercase tracking-[0.15em]">
                © 2025 <span className="text-[#d4af37] font-semibold">STARLUME</span>. Tous droits réservés.
              </p>
              <p className="text-foreground/60 text-sm flex items-center gap-2">
                Made with
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-1 text-[#409eff]" style={{display:'inline'}}>
                  <path d="M7 13L13 13L11 22L17 10L11 10L13 2L7 13Z" fill="currentColor"/>
                </svg>
                by
                <a 
                  href="https://www.ltratech.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#409eff] font-semibold hover:underline"
                >
                  LTRA TECH
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
