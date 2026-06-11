import { GraduationCap, Landmark, Languages, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

const credentials = [
  { icon: Landmark, label: site.bar, sub: "Kayıtlı baro" },
  { icon: GraduationCap, label: "Hukuk Fakültesi", sub: "Lisans eğitimi" },
  { icon: Languages, label: "Türkçe · İngilizce", sub: "İletişim dilleri" },
];

export function AboutPreview() {
  return (
    <Section className="bg-cream">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Görsel/imza alanı */}
        <div className="order-2 lg:order-1">
          <div className="relative rounded-2xl border border-line bg-white p-8 shadow-soft sm:p-10">
            <span className="font-serif text-5xl text-gold-500">&ldquo;</span>
            <p className="mt-2 font-serif text-xl leading-relaxed text-navy-700 sm:text-2xl">
              Her dosya, kendi koşulları içinde değerlendirilmeyi hak eder.
              Önceliğim, sürecin her aşamasında müvekkilimi anlaşılır biçimde
              bilgilendirmek ve hukuki haklarını özenle korumaktır.
            </p>
            <p className="mt-6 font-medium text-navy-700">{site.fullName}</p>
            <p className="text-sm text-muted">Avukat · {site.bar}</p>
          </div>
        </div>

        {/* Metin */}
        <div className="order-1 lg:order-2">
          <span className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-gold-600">
            <span className="h-px w-6 bg-gold-500" />
            Hakkımızda
          </span>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-navy-700 sm:text-4xl">
            Güvene dayalı, şeffaf bir hukuki süreç
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {site.fullName}, {site.bar}'na kayıtlı olarak aile, ceza, iş ve icra
            hukuku alanlarında danışmanlık ve dava takibi yürütmektedir.
            Müvekkillerin sürece dair sorularını açıklıkla yanıtlamayı ve hukuki
            seçenekleri anlaşılır biçimde sunmayı esas alır.
          </p>

          <ul className="mt-8 space-y-4">
            {credentials.map((c) => (
              <li key={c.label} className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-600 shadow-soft">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-medium text-navy-700">{c.label}</p>
                  <p className="text-sm text-muted">{c.sub}</p>
                </div>
              </li>
            ))}
          </ul>

          <ButtonLink href="/hakkimizda" variant="primary" className="mt-9">
            Daha Fazla Bilgi
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
