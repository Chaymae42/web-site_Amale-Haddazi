import { motion, useInView } from "framer-motion";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";
import { useRef } from "react";
import { Link } from "wouter";

const articles = [
  {
    id: 1,
    title: "La puissance du silence",
    excerpt: "Comment l'absence de mots peut parfois crier plus fort que les vers eux-mêmes.",
    date: "12 DÉC",
    readTime: "5 MIN",
    category: "Poésie",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600"
  },
  {
    id: 2,
    title: "L'art de la calligraphie",
    excerpt: "Quand le mouvement de la main rejoint le souffle de l'esprit.",
    date: "05 NOV",
    readTime: "7 MIN",
    category: "Art",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600"
  },
  {
    id: 3,
    title: "Pourquoi la beauté compte",
    excerpt: "La recherche de l'esthétique est un acte de résistance spirituelle.",
    date: "28 OCT",
    readTime: "4 MIN",
    category: "Philosophie",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600"
  }
];

export function BlogSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 100px 0px" });

  return (
    <section id="writings" className="py-20 sm:py-24 relative overflow-hidden bg-background" ref={ref}>
      {/* Simple Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header - Simplified */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
            <BookOpen className="w-4 h-4 text-[#d4af37]" />
            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground mb-4">
            Écrits & <span className="text-gold-gradient italic">Réflexions</span>
          </h2>
          
          <p className="text-foreground/70 font-light text-base sm:text-lg max-w-lg mx-auto">
            Explorez nos derniers articles sur la littérature et l'art.
          </p>
        </motion.div>

        {/* Articles Grid - Simplified Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="group cursor-pointer"
            >
              <div className="bg-white border border-[#d4af37]/10 overflow-hidden h-full flex flex-col hover:border-[#d4af37]/30 hover:shadow-lg transition-all duration-300">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#d4af37] text-white text-xs uppercase tracking-wider font-semibold">
                    {article.category}
                  </span>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  {/* Date */}
                  <div className="flex items-center gap-1.5 mb-3 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {article.date}
                  </div>
                
                {/* Title */}
                <h3 className="font-serif text-2xl text-foreground mb-3 leading-snug group-hover:text-[#d4af37] transition-colors">
                  {article.title}
                </h3>
                
                {/* Excerpt */}
                <p className="text-muted-foreground text-base leading-relaxed mb-4 flex-grow">
                  {article.excerpt}
                </p>
                
                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-[#d4af37]/10">
                  <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {article.readTime}
                  </span>
                  <span className="text-sm uppercase tracking-wider text-foreground group-hover:text-[#d4af37] flex items-center gap-1.5 transition-colors">
                    Lire
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.35 }}
          className="text-center mt-10"
        >
          <Link href="/articles">
            <a className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-foreground hover:text-[#d4af37] transition-colors border-b border-[#d4af37]/30 pb-1 cursor-pointer">
              Voir tous les articles
              <ArrowRight className="w-4 h-4" />
            </a>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
