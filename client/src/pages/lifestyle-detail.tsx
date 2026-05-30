import { useEffect } from "react";
import { useRoute } from "wouter";
import { Heart, Sparkles } from "lucide-react";
import {
  DetailPageLayout,
  DetailContent,
  HighlightsBox,
  InfoCard,
} from "@/components/detail/DetailPageLayout";
import { getLifestyleById, getOtherLifestyleItems } from "@/data/lifestyle";
import NotFound from "@/pages/not-found";

export default function LifestyleDetail() {
  const [, params] = useRoute("/lifestyle/:id");
  const id = Number(params?.id);
  const item = getLifestyleById(id);
  const others = getOtherLifestyleItems(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!item) return <NotFound />;

  return (
    <DetailPageLayout
      backHref="/#lifestyle"
      backLabel="Retour à l'art de vivre"
      title={item.title}
      description={item.description}
      image={item.image}
      badges={[item.subtitle, item.mood]}
      infoCards={
        <>
          <InfoCard icon={Heart} label="Ambiance" value={item.mood} />
          <InfoCard icon={Sparkles} label="Type" value={item.subtitle} />
        </>
      }
      relatedTitle="Autres moments"
      relatedItems={others.map((l) => ({
        id: l.id,
        title: l.title,
        image: l.image,
        category: l.subtitle,
        href: `/lifestyle/${l.id}`,
      }))}
      sidebar={
        <>
          <div className="border border-[#d4af37]/10 overflow-hidden bg-white">
            <img src={item.image} alt={item.title} className="w-full aspect-[4/5] object-cover" />
          </div>
          <HighlightsBox title="En résumé" items={item.highlights} icon={Heart} />
        </>
      }
    >
      <DetailContent title="À propos de ce moment" paragraphs={item.longDescription} />
    </DetailPageLayout>
  );
}
