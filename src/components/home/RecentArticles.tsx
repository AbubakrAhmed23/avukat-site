import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/blog";
import { ArrowRight } from "lucide-react";

export function RecentArticles() {
  const articles = getAllArticles().slice(0, 3);
  if (articles.length === 0) return null;

  return (
    <Section className="bg-white">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Makaleler"
          title="Bilgilendirici hukuk yazıları"
          description="Sürece dair merak edilen konuları sade bir dille ele alan genel bilgilendirme yazıları."
        />
        <ButtonLink href="/makaleler" variant="secondary" className="shrink-0">
          Tüm Makaleler
          <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {articles.map((article, i) => (
          <Reveal key={article.slug} delay={i * 80}>
            <ArticleCard article={article} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
