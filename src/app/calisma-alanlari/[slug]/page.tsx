import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Phone, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { practiceAreas, getPracticeArea } from "@/lib/content";
import { site, telHref, whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return practiceAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) return {};
  return pageMetadata({
    title: area.title,
    description: area.summary,
    path: `/calisma-alanlari/${area.slug}`,
  });
}

export default async function PracticeAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) notFound();

  const others = practiceAreas.filter((a) => a.slug !== slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Çalışma Alanları", path: "/calisma-alanlari" },
          { name: area.title, path: `/calisma-alanlari/${area.slug}` },
        ])}
      />
      <PageHero
        title={area.title}
        description={area.intro}
        breadcrumbs={[
          { name: "Ana Sayfa", href: "/" },
          { name: "Çalışma Alanları", href: "/calisma-alanlari" },
          { name: area.title },
        ]}
      />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* İçerik */}
          <div className="lg:col-span-8">
            <div className="space-y-10">
              {area.topics.map((t) => (
                <div key={t.heading}>
                  <h2 className="flex items-start gap-3 font-serif text-2xl font-semibold text-navy-700">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-gold-600" />
                    {t.heading}
                  </h2>
                  <p className="mt-3 pl-8 text-base leading-relaxed text-ink/90">
                    {t.body}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-12 rounded-card border border-line bg-cream px-6 py-4 text-sm leading-relaxed text-muted">
              Bu içerik genel bilgilendirme amaçlıdır; hukuki danışmanlık veya
              dava sonucu garantisi niteliği taşımaz. Somut durumunuz için
              iletişime geçebilirsiniz.
            </p>
          </div>

          {/* Yan panel — CTA + diğer alanlar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-card bg-navy-700 p-7 text-white">
                <h3 className="font-serif text-xl font-semibold">
                  Bu konuda yardıma mı ihtiyacınız var?
                </h3>
                <p className="mt-2 text-sm text-navy-100">
                  Durumunuzu değerlendirmek için bir ön görüşme planlayalım.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <ButtonLink href="/iletisim" variant="gold" className="w-full">
                    Ön Görüşme Talebi
                  </ButtonLink>
                  <a
                    href={telHref}
                    className="inline-flex items-center justify-center gap-2 text-sm text-navy-100 hover:text-gold-300"
                  >
                    <Phone className="h-4 w-4" /> {site.phoneDisplay}
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-sm text-navy-100 hover:text-gold-300"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </div>

              <div className="rounded-card border border-line bg-white p-7">
                <h3 className="mb-4 font-serif text-lg font-semibold text-navy-700">
                  Diğer Çalışma Alanları
                </h3>
                <ul className="space-y-2">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/calisma-alanlari/${o.slug}`}
                        className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-navy-700 hover:bg-navy-50"
                      >
                        {o.title}
                        <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
