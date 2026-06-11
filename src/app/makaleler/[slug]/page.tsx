import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, Calendar, ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactCta } from "@/components/home/ContactCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { getAllArticles, getArticle, formatDateTR } from "@/lib/blog";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/makaleler/${article.slug}`,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: { "@type": "Person", name: site.fullName },
    publisher: { "@type": "Organization", name: site.siteName },
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Makaleler", path: "/makaleler" },
          { name: article.title, path: `/makaleler/${article.slug}` },
        ])}
      />
      <PageHero
        title={article.title}
        breadcrumbs={[
          { name: "Ana Sayfa", href: "/" },
          { name: "Makaleler", href: "/makaleler" },
          { name: article.category },
        ]}
      />

      <Section className="bg-white">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-muted">
            <span className="rounded-full bg-navy-50 px-3 py-1 font-medium text-navy-600">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDateTR(article.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {article.readingMinutes} dakika okuma
            </span>
          </div>

          <article
            className="prose-legal"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />

          <div className="mt-12 border-t border-line pt-6">
            <Link
              href="/makaleler"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-700 hover:text-navy-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Tüm makalelere dön
            </Link>
          </div>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
