import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/ArticleCard";
import { ContactCta } from "@/components/home/ContactCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { getAllArticles } from "@/lib/blog";

export const metadata: Metadata = pageMetadata({
  title: "Makaleler",
  description:
    "Aile, ceza, iş ve icra hukukuna dair genel bilgilendirme yazıları. Süreçleri sade bir dille açıklayan içerikler.",
  path: "/makaleler",
});

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Makaleler", path: "/makaleler" },
        ])}
      />
      <PageHero
        title="Makaleler"
        description="Hukuki süreçlere dair merak edilen konuları genel hatlarıyla ele alan bilgilendirme yazıları."
        breadcrumbs={[{ name: "Ana Sayfa", href: "/" }, { name: "Makaleler" }]}
      />
      <Section className="bg-white">
        {articles.length === 0 ? (
          <p className="text-muted">Yakında makaleler eklenecektir.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </Section>
      <ContactCta />
    </>
  );
}
