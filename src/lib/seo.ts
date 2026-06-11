import type { Metadata } from "next";
import { site } from "./site";

/** Sayfa metadata'sı üretir (canonical + Open Graph dahil). */
export function pageMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${site.domain}${path}`;
  const fullTitle =
    path === "/" ? `${site.siteName}` : `${title} | ${site.fullName}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.siteName,
      locale: site.locale,
      type: "website",
    },
  };
}

/**
 * JSON-LD: Attorney / LegalService.
 * ⚠️ Yalnızca izinli, nötr bilgiler. Övgü/derecelendirme/uzmanlık iddiası YOK.
 */
export function attorneyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Attorney",
    name: site.fullName,
    url: site.domain,
    telephone: site.phoneE164,
    email: site.email,
    areaServed: site.city,
    memberOf: { "@type": "Organization", name: site.bar },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.addressLine,
      addressLocality: site.district,
      addressRegion: site.city,
      addressCountry: "TR",
    },
    knowsAbout: [
      "Aile Hukuku",
      "Ceza Hukuku",
      "İş Hukuku",
      "İcra ve İflas Hukuku",
    ],
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.domain}${item.path}`,
    })),
  };
}
