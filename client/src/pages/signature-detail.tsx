import { useEffect } from "react";
import { useRoute } from "wouter";
import { PenLine, Package, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DetailPageLayout,
  DetailContent,
  HighlightsBox,
  InfoCard,
} from "@/components/detail/DetailPageLayout";
import { DetailSidebarImage } from "@/components/detail/DetailImageCarousel";
import { getSignatureById, getOtherSignatureItems } from "@/data/signature";
import NotFound from "@/pages/not-found";

export default function SignatureDetail() {
  const [, params] = useRoute("/signature/:id");
  const id = Number(params?.id);
  const item = getSignatureById(id);
  const others = getOtherSignatureItems(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!item) return <NotFound />;

  const handleContact = () => {
    const message = `Bonjour, je souhaite en savoir plus sur : ${item.title} (Signature Starlume).`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <DetailPageLayout
      backHref="/#signature"
      backLabel="Retour à la ligne Signature"
      title={item.title}
      description={item.description}
      image={item.image}
      badges={["Signature Starlume", item.subtitle]}
      infoCards={
        <>
          <InfoCard icon={PenLine} label="Service" value={item.title} />
          <InfoCard icon={Sparkles} label="Ligne" value="Signature Starlume — Exclusive" />
        </>
      }
      relatedTitle="Autres services"
      relatedItems={others.map((s) => ({
        id: s.id,
        title: s.title,
        image: s.image,
        category: s.subtitle,
        href: `/signature/${s.id}`,
      }))}
      sidebar={
        <>
          <DetailSidebarImage
            image={item.image}
            alt={item.title}
            minHeightClassName="min-h-[280px] md:min-h-[360px]"
          />
          <HighlightsBox title="Prestations" items={item.highlights} icon={PenLine} />
          <HighlightsBox title="Livraisons" items={item.deliverables} icon={Package} />
          <Button
            onClick={handleContact}
            className="btn-luxury text-white hover:text-white w-full uppercase tracking-[0.15em] rounded-none py-5 font-bold text-xs"
          >
            Demander un devis
          </Button>
        </>
      }
    >
      <DetailContent title="À propos du service" paragraphs={item.longDescription} />
    </DetailPageLayout>
  );
}
