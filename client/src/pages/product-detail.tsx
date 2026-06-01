import { useEffect } from "react";
import { useRoute } from "wouter";
import { Tag, Star, BookOpen, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DetailPageLayout,
  DetailContent,
  HighlightsBox,
  InfoCard,
} from "@/components/detail/DetailPageLayout";
import { DetailSidebarImage } from "@/components/detail/DetailImageCarousel";
import { getProductById, getOtherProducts } from "@/data/products";
import { formatEuroToDh } from "@/lib/currency";
import NotFound from "@/pages/not-found";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const id = Number(params?.id);
  const product = getProductById(id);
  const others = getOtherProducts(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <NotFound />;

  const handleOrder = () => {
    const message = `Bonjour, je souhaite commander l'œuvre : ${product.title}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <DetailPageLayout
      backHref="/#products"
      backLabel="Retour aux œuvres"
      title={product.title}
      description={product.description}
      image={product.image}
      badges={[product.category, product.badge]}
      infoCards={
        <>
          <InfoCard icon={Tag} label="Catégorie" value={product.category} />
          <InfoCard
            icon={Star}
            label="Prix"
            value={product.price !== null ? formatEuroToDh(product.price) : "Sur devis"}
          />
          <InfoCard icon={BookOpen} label="Format" value={product.format} />
          {product.publisher && (
            <InfoCard icon={BookOpen} label="Éditeur" value={product.publisher} />
          )}
        </>
      }
      relatedTitle="Autres œuvres"
      relatedItems={others.map((p) => ({
        id: p.id,
        title: p.title,
        image: p.image,
        category: p.category,
        href: `/products/${p.id}`,
      }))}
      sidebar={
        <>
          <DetailSidebarImage
            image={product.image}
            alt={product.title}
            minHeightClassName="min-h-[280px] md:min-h-[360px]"
          />
          <HighlightsBox title="Caractéristiques" items={product.highlights} icon={Star} />
          <Button
            onClick={handleOrder}
            className="btn-luxury text-white hover:text-white w-full uppercase tracking-[0.15em] rounded-none py-5 font-bold text-xs"
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Commander
          </Button>
        </>
      }
    >
      <DetailContent title="À propos de l'œuvre" paragraphs={product.longDescription} />
    </DetailPageLayout>
  );
}
