import type { Metadata } from "next";
import {
  GraduationCap,
  Landmark,
  Languages,
  Scale,
  BadgeCheck,
  CalendarClock,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactCta } from "@/components/home/ContactCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site, experienceYears } from "@/lib/site";
import { practiceAreas } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Hakkımızda",
  description: `${site.fullName} — ${site.bar}'na kayıtlı avukat. Eğitim, çalışma alanları ve meslek anlayışı hakkında bilgi.`,
  path: "/hakkimizda",
});

const facts = [
  { icon: Landmark, label: "Kayıtlı Baro", value: site.bar },
  { icon: BadgeCheck, label: "Baro Sicil No", value: site.barRegistrationNo },
  { icon: CalendarClock, label: "Mesleki Deneyim", value: `${experienceYears}+ yıl` },
  { icon: GraduationCap, label: "Eğitim", value: "Hukuk Fakültesi" },
  { icon: Languages, label: "Diller", value: "Türkçe · İngilizce" },
  { icon: Scale, label: "Çalışma Alanları", value: "Aile · Ceza · İş · İcra" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Hakkımızda", path: "/hakkimizda" },
        ])}
      />
      <PageHero
        title={site.fullName}
        description={`${site.bar}'na kayıtlı olarak aile, ceza, iş ve icra hukuku alanlarında danışmanlık ve dava takibi.`}
        breadcrumbs={[{ name: "Ana Sayfa", href: "/" }, { name: "Hakkımızda" }]}
      />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Metin */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-ink/90">
              <p>
                {site.fullName}, {site.bar}'na kayıtlı bir avukat olarak hukukun
                farklı alanlarında danışmanlık ve dava takibi hizmeti
                vermektedir. Çalışmalarında, her dosyanın kendine özgü
                koşullarını esas alan, dikkatli ve şeffaf bir yaklaşımı
                benimser.
              </p>
              <p>
                Mesleki faaliyetin merkezinde, müvekkilin hukuki sürecin her
                aşamasında anlaşılır biçimde bilgilendirilmesi yer alır.
                Atılabilecek adımlar, olası sonuçlar ve süreç hakkında açık bir
                iletişim kurulması önceliklidir.
              </p>
              <p>
                Aile, ceza, iş ve icra hukuku başta olmak üzere; uyuşmazlıkların
                hukuka uygun biçimde çözülmesi ve müvekkilin haklarının özenle
                korunması amaçlanır. Avukatlık mesleğinin temel ilkeleri olan
                bağımsızlık, dürüstlük ve sır saklama yükümlülüğü çalışmaların
                esasını oluşturur.
              </p>
            </div>

            {/* Çalışma alanları kısa liste */}
            <h2 className="mt-12 font-serif text-2xl font-semibold text-navy-700">
              Başlıca Çalışma Alanları
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {practiceAreas.map((a) => (
                <li
                  key={a.slug}
                  className="flex items-start gap-3 rounded-lg border border-line bg-cream px-4 py-3"
                >
                  <a.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <span className="text-sm font-medium text-navy-700">
                    {a.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Künye kartı */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-card border border-line bg-cream p-7 shadow-soft">
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-700 font-serif text-2xl font-semibold text-gold-400">
                  AÇ
                </span>
                <div>
                  <p className="font-serif text-lg font-semibold text-navy-700">
                    {site.fullName}
                  </p>
                  <p className="text-sm text-muted">Avukat</p>
                </div>
              </div>
              <dl className="space-y-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-600 shadow-soft">
                      <f.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="text-xs text-muted">{f.label}</dt>
                      <dd className="text-sm font-medium text-navy-700">
                        {f.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
