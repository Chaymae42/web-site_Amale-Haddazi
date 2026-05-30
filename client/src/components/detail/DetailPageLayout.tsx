import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { RelatedItemsCarousel } from "@/components/detail/RelatedItemsCarousel";
import { BackToSectionLink } from "@/components/detail/BackToSectionLink";
import type { ReactNode } from "react";

export type RelatedItem = {
  id: number;
  title: string;
  image: string;
  category?: string;
  date?: string;
  href: string;
};

type DetailPageLayoutProps = {
  backHref: string;
  backLabel: string;
  title: string;
  description: string;
  image: string;
  badges?: string[];
  infoCards?: ReactNode;
  children: ReactNode;
  sidebar?: ReactNode;
  relatedTitle?: string;
  relatedItems?: RelatedItem[];
};

export function DetailPageLayout({
  backHref,
  backLabel,
  title,
  description,
  image,
  badges = [],
  infoCards,
  children,
  sidebar,
  relatedTitle = "Découvrir aussi",
  relatedItems = [],
}: DetailPageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background" />
        </div>

        <div className="container mx-auto px-6 relative z-10 pb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BackToSectionLink
              href={backHref}
              label={backLabel}
              className="inline-flex items-center gap-2 text-white/60 hover:text-[#d4af37] transition-colors mb-10"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-4xl"
          >
            {badges.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1 bg-[#d4af37] text-white text-[10px] uppercase tracking-wider font-bold first:bg-[#d4af37] [&:not(:first-child)]:bg-white/10 [&:not(:first-child)]:border [&:not(:first-child)]:border-white/20"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              {title}
            </h1>

            <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
              {description}
            </p>
          </motion.div>
        </div>
      </section>

      {infoCards && (
        <section className="py-12 relative">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 -mt-8 relative z-10">
              {infoCards}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-2">{children}</div>
            {sidebar && <aside className="space-y-8">{sidebar}</aside>}
          </div>
        </div>
      </section>

      {relatedItems.length > 0 && (
        <section className="py-20 border-t border-[#d4af37]/10 relative">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                <span className="text-gold-gradient">{relatedTitle}</span>
              </h2>
            </div>

            <RelatedItemsCarousel items={relatedItems} />
          </div>
        </section>
      )}

      <Footer />
      <FloatingActions />
    </div>
  );
}

export function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white border border-[#d4af37]/10 p-5 space-y-2 hover:border-[#d4af37]/25 transition-colors">
      <div className="flex items-center gap-2 text-[#d4af37]">
        <Icon className="w-4 h-4" />
        <span className="text-[10px] uppercase tracking-[0.25em] font-semibold">{label}</span>
      </div>
      <p className="text-foreground text-sm leading-relaxed">{value}</p>
    </div>
  );
}

export function DetailContent({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/50" />
        <Sparkles className="w-5 h-5 text-[#d4af37]" />
        <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]/50" />
      </div>

      <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8">
        {title.split(" ").slice(0, -1).join(" ")}{" "}
        <span className="text-gold-gradient">{title.split(" ").slice(-1)}</span>
      </h2>

      <div className="space-y-6">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-foreground/75 text-base md:text-lg leading-relaxed font-light"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

export function HighlightsBox({
  title,
  items,
  icon: Icon,
}: {
  title: string;
  items: string[];
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="bg-white border border-[#d4af37]/10 p-8">
      <div className="flex items-center gap-3 mb-6">
        <Icon className="w-5 h-5 text-[#d4af37]" />
        <h3 className="font-serif text-xl text-foreground">{title}</h3>
      </div>
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3 text-foreground/70 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] mt-2 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
