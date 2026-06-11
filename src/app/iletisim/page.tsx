import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site, telHref, mailHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "İletişim",
  description: `${site.fullName} ile iletişime geçin. Telefon, WhatsApp, e-posta ve iletişim formu üzerinden ön görüşme talep edebilirsiniz.`,
  path: "/iletisim",
});

const channels = [
  { icon: Phone, label: "Telefon", value: site.phoneDisplay, href: telHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Mesaj gönderin", href: whatsappHref, external: true },
  { icon: Mail, label: "E-posta", value: site.email, href: mailHref },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "İletişim", path: "/iletisim" },
        ])}
      />
      <PageHero
        title="İletişim"
        description="Sorularınızı iletmek veya bir ön görüşme planlamak için aşağıdaki kanallardan birini kullanabilirsiniz."
        breadcrumbs={[{ name: "Ana Sayfa", href: "/" }, { name: "İletişim" }]}
      />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sol — bilgiler */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-navy-700">
              İletişim Bilgileri
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Hafta içi mesai saatleri içinde size en kısa sürede dönüş yapmaya
              özen gösteriyoruz.
            </p>

            <ul className="mt-8 space-y-4">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-card border border-line bg-cream p-4 transition-colors hover:border-gold-300"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-600 shadow-soft">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs text-muted">{c.label}</span>
                      <span className="block font-medium text-navy-700">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 rounded-card border border-line bg-cream p-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-600 shadow-soft">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted">Adres</span>
                  <span className="block font-medium text-navy-700">
                    {site.addressLine}, {site.addressDistrictCity}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-4 rounded-card border border-line bg-cream p-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-600 shadow-soft">
                  <Clock className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted">Çalışma Saatleri</span>
                  <span className="block font-medium text-navy-700">
                    {site.workingHours}
                  </span>
                </span>
              </li>
            </ul>

            {/* Harita */}
            <div className="mt-8 overflow-hidden rounded-card border border-line">
              <iframe
                title="Harita"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  site.mapEmbedQuery,
                )}&output=embed`}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Sağ — form */}
          <div className="lg:col-span-7">
            <div className="rounded-card border border-line bg-cream p-7 sm:p-9">
              <h2 className="font-serif text-2xl font-semibold text-navy-700">
                Ön Görüşme Talebi
              </h2>
              <p className="mt-2 text-sm text-muted">
                Aşağıdaki formu doldurun; en kısa sürede sizinle iletişime
                geçelim.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
