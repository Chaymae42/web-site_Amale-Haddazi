import { useEffect } from "react";
import { useRoute } from "wouter";
import { Calendar, MapPin, Images } from "lucide-react";
import {
  DetailPageLayout,
  DetailContent,
  HighlightsBox,
  InfoCard,
} from "@/components/detail/DetailPageLayout";
import { getGalleryById, getOtherGalleryItems } from "@/data/gallery";
import NotFound from "@/pages/not-found";

export default function GalleryDetail() {
  const [, params] = useRoute("/gallery/:id");
  const id = Number(params?.id);
  const item = getGalleryById(id);
  const others = getOtherGalleryItems(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!item) return <NotFound />;

  return (
    <DetailPageLayout
      backHref="/#gallery"
      backLabel="Retour à la galerie"
      title={item.title}
      description={item.description}
      image={item.image}
      badges={[item.category]}
      infoCards={
        <>
          {item.date && <InfoCard icon={Calendar} label="Date" value={item.date} />}
          {item.location && <InfoCard icon={MapPin} label="Lieu" value={item.location} />}
          <InfoCard icon={Images} label="Catégorie" value={item.category} />
        </>
      }
      relatedTitle="Autres visuels"
      relatedItems={others.map((g) => ({
        id: g.id,
        title: g.title,
        image: g.image,
        category: g.category,
        href: `/gallery/${g.id}`,
      }))}
      sidebar={
        <>
          <div className="border border-[#d4af37]/10 overflow-hidden bg-white">
            <img src={item.image} alt={item.title} className="w-full object-contain bg-black/5" />
          </div>
          <HighlightsBox title="Moments clés" items={item.highlights} icon={Images} />
        </>
      }
    >
      <DetailContent title="À propos de l'image" paragraphs={item.longDescription} />
    </DetailPageLayout>
  );
}
