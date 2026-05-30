import { useEffect } from "react";
import { useRoute } from "wouter";
import { Calendar, Clock, BookOpen } from "lucide-react";
import {
  DetailPageLayout,
  DetailContent,
  HighlightsBox,
  InfoCard,
} from "@/components/detail/DetailPageLayout";
import { getArticleById, getOtherArticles } from "@/data/articles";
import NotFound from "@/pages/not-found";

export default function ArticleDetail() {
  const [, params] = useRoute("/articles/:id");
  const id = Number(params?.id);
  const article = getArticleById(id);
  const others = getOtherArticles(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) return <NotFound />;

  return (
    <DetailPageLayout
      backHref="/#writings"
      backLabel="Retour aux écrits"
      title={article.title}
      description={article.excerpt}
      image={article.image}
      badges={[article.category, article.readTime]}
      infoCards={
        <>
          <InfoCard icon={Calendar} label="Date" value={article.fullDate} />
          <InfoCard icon={Clock} label="Lecture" value={article.readTime} />
          <InfoCard icon={BookOpen} label="Catégorie" value={article.category} />
        </>
      }
      relatedTitle="Autres écrits"
      relatedItems={others.map((a) => ({
        id: a.id,
        title: a.title,
        image: a.image,
        category: a.category,
        date: a.date,
        href: `/articles/${a.id}`,
      }))}
      sidebar={
        <>
          <div className="border border-[#d4af37]/10 overflow-hidden bg-white">
            <img src={article.image} alt={article.title} className="w-full aspect-[16/10] object-contain bg-black/5" />
          </div>
          <HighlightsBox title="Points clés" items={article.highlights} icon={BookOpen} />
        </>
      }
    >
      <DetailContent title="À propos du poème" paragraphs={article.longDescription} />
    </DetailPageLayout>
  );
}
