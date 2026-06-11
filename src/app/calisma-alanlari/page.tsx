import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { ContactCta } from "@/components/home/ContactCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { practiceAreas } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Çalışma Alanları",
  description:
    "Aile, ceza, iş ve icra hukuku alanlarında danışmanlık ve dava takibi. Her alanın nasıl işlediğine dair bilgilendirici sayfalar.",
  path: "/calisma-alanlari",
});

export default function PracticeAreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Çalışma Alanları", path: "/calisma-alanlari" },
        ])}
      />
      <PageHero
        title="Çalışma Alanları"
        description="Hukuki desteğe ihtiyaç duyabileceğiniz başlıca alanlar ve süreçlerin genel işleyişi."
        breadcrumbs={[{ name: "Ana Sayfa", href: "/" }, { name: "Çalışma Alanları" }]}
      />
      <Section className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2">
          {practiceAreas.map((area) => (
            <PracticeAreaCard key={area.slug} area={area} />
          ))}
        </div>
        <p className="mt-10 rounded-card border border-line bg-cream px-6 py-4 text-sm leading-relaxed text-muted">
          Not: Bu sayfalardaki içerikler yalnızca genel bilgilendirme amaçlıdır
          ve hukuki danışmanlık niteliği taşımaz. Her uyuşmazlık kendi koşulları
          içinde değerlendirilir.
        </p>
      </Section>
      <ContactCta />
    </>
  );
}
