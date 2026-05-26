import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Clock, Calendar, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { useEffect } from "react";

const articles = [
  {
    id: 1,
    title: "La puissance du silence",
    excerpt: "Comment l'absence de mots peut parfois crier plus fort que les vers eux-mêmes. Une exploration profonde de ce que le silence révèle dans la poésie moderne.",
    date: "12 DÉC 2024",
    readTime: "5 MIN",
    category: "Poésie",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800"
  },
  {
    id: 2,
    title: "L'art de la calligraphie arabe",
    excerpt: "Quand le mouvement de la main rejoint le souffle de l'esprit. Découvrez l'histoire millénaire de cet art sacré qui transforme les lettres en œuvres d'art.",
    date: "05 NOV 2024",
    readTime: "7 MIN",
    category: "Art",
    image: "https://images.unsplash.com/photo-1618556658017-82a9e4841dc0?w=800"
  },
  {
    id: 3,
    title: "Pourquoi la beauté compte",
    excerpt: "La recherche de l'esthétique est un acte de résistance spirituelle. Dans un monde qui valorise l'utile, la beauté nous rappelle notre humanité.",
    date: "28 OCT 2024",
    readTime: "4 MIN",
    category: "Philosophie",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800"
  },
  {
    id: 4,
    title: "Les mots qui guérissent",
    excerpt: "La poésie comme thérapie de l'âme. Comment les vers peuvent apaiser les blessures invisibles et ouvrir des chemins vers la guérison intérieure.",
    date: "15 OCT 2024",
    readTime: "6 MIN",
    category: "Poésie",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800"
  },
  {
    id: 5,
    title: "L'héritage des poètes arabes",
    excerpt: "De Mutanabbi à Mahmoud Darwish, voyage à travers les siècles de poésie arabe qui ont façonné la littérature mondiale.",
    date: "01 OCT 2024",
    readTime: "8 MIN",
    category: "Histoire",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800"
  },
  {
    id: 6,
    title: "Écrire dans l'obscurité",
    excerpt: "Comment les moments difficiles peuvent devenir source d'inspiration. La créativité comme lumière dans les ténèbres de l'existence.",
    date: "20 SEP 2024",
    readTime: "5 MIN",
    category: "Réflexion",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800"
  }
];

export default function Articles() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-20 relative overflow-hidden min-h-[70vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1920" 
            alt="Articles background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/65 to-black/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-[120px]" />
        
        <div className="container mx-auto px-6 relative z-10">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link href="/">
              <a className="inline-flex items-center gap-2 text-white/60 hover:text-[#d4af37] transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm uppercase tracking-wider">Retour à l'accueil</span>
              </a>
            </Link>
          </motion.div>
          
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/50" />
              <BookOpen className="w-6 h-6 text-[#d4af37]" />
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/50" />
            </div>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-6">
              Tous les <span className="text-gold-gradient italic">Articles</span>
            </h1>
            
            <p className="text-white/60 text-lg md:text-xl font-light max-w-xl mx-auto">
              Explorez notre collection d'écrits sur la poésie, l'art et la philosophie.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.4 }}
                className="group cursor-pointer"
              >
                <div className="bg-white border border-[#d4af37]/10 overflow-hidden hover:border-[#d4af37]/30 hover:shadow-xl transition-all duration-500">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Category Badge */}
                    <span className="absolute top-4 left-4 px-3 py-1 bg-[#d4af37] text-white text-xs uppercase tracking-wider font-semibold">
                      {article.category}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-foreground/60">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h3 className="font-serif text-2xl text-foreground mb-3 leading-snug group-hover:text-[#d4af37] transition-colors">
                      {article.title}
                    </h3>
                    
                    {/* Excerpt */}
                    <p className="text-foreground/70 text-base leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                    
                    {/* Read More */}
                    <span className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-foreground group-hover:text-[#d4af37] transition-colors">
                      Lire l'article
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
              <Sparkles className="w-5 h-5 text-[#d4af37]" />
              <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
              Envie de <span className="text-gold-gradient italic">contribuer</span> ?
            </h2>
            
            <p className="text-foreground/70 text-lg mb-8">
              Partagez vos écrits et rejoignez notre communauté de passionnés.
            </p>
            
            <Link href="/#contact">
              <a className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#b8860b] via-[#d4af37] to-[#b8860b] text-white uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity">
                Nous contacter
                <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </div>
  );
}
