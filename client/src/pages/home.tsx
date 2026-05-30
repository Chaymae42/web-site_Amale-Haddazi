import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProductSection } from "@/components/ProductSection";
import { BlogSection } from "@/components/BlogSection";
import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { motion } from "framer-motion";
import { EventsSection } from "@/components/EventsSection";
import { GallerySection } from "@/components/GallerySection";
import { SignatureSection } from "@/components/SignatureSection";
import { LifestyleSection } from "@/components/LifestyleSection";
import { useEffect, useLayoutEffect } from "react";
import { runHomeSectionScroll } from "@/lib/scrollToSection";

export default function Home() {
  useLayoutEffect(() => {
    runHomeSectionScroll();
  }, []);

  useEffect(() => {
    runHomeSectionScroll();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-[#d4af37]/30 selection:text-foreground relative overflow-x-hidden">
      {/* Noise Texture Overlay */}
      <div className="noise-overlay" />
      
      {/* Cursor Glow Effect (decorative) */}
      <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_600px_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(212,175,55,0.03),transparent)]" />
      </div>
      
      {/* Page Content */}
      <Navigation />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        <Hero />
        
        {/* Smooth Section Transitions */}
        <div className="relative">
          <ProductSection />
          <EventsSection />
          <GallerySection />
          <SignatureSection />
          <LifestyleSection />
          <BlogSection />
          <AboutSection />
          
        </div>
        
        <Footer />
      </motion.main>
      
      <FloatingActions />
    </div>
  );
}
