import { motion, useInView } from "framer-motion";
import { formatEuroToDh } from "@/lib/currency";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Sparkles, Star, ArrowRight } from "lucide-react";
import book1 from "@assets/e380ad0b-c607-4a39-a5b2-10433a1fcf48_1765987299927.jpg";
import book2 from "@assets/generated_images/open_literary_book_with_aesthetic_lighting.png";
import parchment from "@assets/fd368050-3e2f-4fb0-b28c-edd1455d518f_1765987299927.jpg";
import { useRef } from "react";

const products = [
  {
    id: 1,
    title: "L'Écho du Silence",
    category: "Recueil de Poésie",
    description: "Une exploration profonde des sentiments inexprimés, reliée dans une édition limitée.",
    price: 25, // en euro
    image: book1,
    rating: 5,
    badge: "Bestseller"
  },
  {
    id: 2,
    title: "Fragments d'Âme",
    category: "Essais Littéraires",
    description: "Des réflexions intimes sur la nature humaine, la spiritualité et la beauté du monde.",
    price: 30, // en euro
    image: book2,
    rating: 5,
    badge: "Nouveau"
  },
  {
    id: 3,
    title: "Plume & Encre",
    category: "Service d'Écriture",
    description: "Rédaction de textes sur mesure pour vos événements spéciaux et correspondances.",
    price: null, // Sur devis
    image: parchment, 
    rating: 5,
    badge: "Premium"
  }
];

export function ProductSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 120px 0px" });

  const handleWhatsApp = (productTitle: string) => {
    const message = `Bonjour, je souhaite commander l'œuvre : ${productTitle}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="products" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Luxury Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-[100px]" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }} />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="text-center mb-20 space-y-6"
        >
          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/50" />
            <Sparkles className="w-5 h-5 text-[#d4af37]" />
            <div className="w-20 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/50" />
          </div>
          
          <span className="inline-block px-4 py-1 text-[10px] uppercase tracking-[0.4em] text-[#d4af37] border border-[#d4af37]/30 rounded-full bg-[#d4af37]/5">
            Collection Exclusive
          </span>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight">
            Œuvres & <span className="text-gold-gradient">Services</span>
          </h2>
          
          <p className="text-muted-foreground max-w-xl mx-auto font-light text-lg tracking-wide">
            Des créations uniques pour les amoureux des mots, 
            <span className="text-[#d4af37]"> façonnées avec passion et élégance.</span>
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.45, ease: "easeOut" }}
              className="group cursor-pointer"
            >
              {/* Card Container */}
              <div className="relative">
                {/* Badge */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.08 + 0.12, duration: 0.3 }}
                  className="absolute -top-3 -right-3 z-20"
                >
                  <span className="inline-flex items-center gap-1 px-4 py-1.5 bg-gradient-to-r from-[#b8860b] via-[#d4af37] to-[#b8860b] text-white text-[10px] uppercase tracking-wider font-bold shadow-lg shadow-[#d4af37]/30">
                    <Star className="w-3 h-3 fill-current" />
                    {product.badge}
                  </span>
                </motion.div>

                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden mb-8 bg-white shadow-luxury group-hover:shadow-luxury-hover transition-all duration-400">
                  {/* Golden Border Glow on Hover */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#d4af37]/30 transition-all duration-500 z-10" />
                  
                  {/* Corner Decorations */}
                  <div className="absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2 border-[#d4af37]/0 group-hover:border-[#d4af37]/50 transition-all duration-500 z-10" />
                  <div className="absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2 border-[#d4af37]/0 group-hover:border-[#d4af37]/50 transition-all duration-500 z-10" />
                  
                  {/* Image with Zoom Effect */}
                  <div className="w-full h-full overflow-hidden p-3">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <Button
                      onClick={() => handleWhatsApp(product.title)}
                      className="btn-luxury text-white hover:text-white uppercase tracking-[0.2em] rounded-none px-10 py-6 transform translate-y-8 group-hover:translate-y-0 transition-all duration-350 font-bold text-sm"
                    >
                      <ShoppingBag className="w-4 h-4 mr-3" />
                      Commander
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="text-center space-y-4">
                {/* Category */}
                <motion.span 
                  className="inline-flex items-center gap-2 text-[10px] text-[#d4af37] uppercase tracking-[0.3em] font-bold"
                >
                  <span className="w-4 h-[1px] bg-[#d4af37]/50" />
                  {product.category}
                  <span className="w-4 h-[1px] bg-[#d4af37]/50" />
                </motion.span>
                
                {/* Title */}
                <h3 className="font-serif text-3xl lg:text-4xl text-foreground group-hover:text-gold-gradient-static transition-all duration-500">
                  {product.title}
                </h3>
                
                {/* Rating */}
                <div className="flex justify-center gap-1">
                  {[...Array(product.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                  ))}
                </div>
                
                {/* Description */}
                <p className="text-base text-foreground/70 leading-relaxed px-4 font-light tracking-wide max-w-xs mx-auto">
                  {product.description}
                </p>
                
                {/* Price */}
                <div className="pt-4">
                  <span className="inline-flex items-center gap-3 text-foreground font-serif text-2xl">
                    <span className="w-8 h-[1px] bg-[#d4af37]/30" />
                    <span className="text-gold-gradient-static italic">
                      {product.price !== null ? formatEuroToDh(product.price) : 'Sur Devis'}
                    </span>
                    <span className="w-8 h-[1px] bg-[#d4af37]/30" />
                  </span>
                </div>
                
                {/* Quick Action */}
                <motion.button
                  whileHover={{ x: 5 }}
                  onClick={() => handleWhatsApp(product.title)}
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-foreground/60 hover:text-[#d4af37] transition-colors pt-2 group/btn"
                >
                  En savoir plus
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Divider */}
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
