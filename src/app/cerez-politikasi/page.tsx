import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Çerez Politikası",
  description:
    "Bu internet sitesinde kullanılan çerezler ve çerez tercihlerinizi yönetme yöntemleri hakkında bilgilendirme.",
  path: "/cerez-politikasi",
});

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        title="Çerez Politikası"
        breadcrumbs={[{ name: "Ana Sayfa", href: "/" }, { name: "Çerez Politikası" }]}
      />
      <Section className="bg-white">
        <div className="prose-legal mx-auto max-w-3xl">
          <h2>Çerez Nedir?</h2>
          <p>
            Çerezler, ziyaret ettiğiniz internet siteleri tarafından tarayıcınız
            aracılığıyla cihazınıza kaydedilen küçük metin dosyalarıdır. Bu
            dosyalar, sitenin düzgün çalışması ve kullanıcı deneyiminin
            iyileştirilmesi amacıyla kullanılır.
          </p>

          <h2>Kullanılan Çerez Türleri</h2>
          <ul>
            <li>
              <strong>Zorunlu çerezler:</strong> Sitenin temel işlevlerinin
              çalışması için gereklidir.
            </li>
            <li>
              <strong>Performans/analiz çerezleri:</strong> Sitenin nasıl
              kullanıldığını anlamak amacıyla, yalnızca onayınız olması hâlinde
              kullanılabilir.
            </li>
          </ul>

          <h2>Çerez Tercihlerinin Yönetimi</h2>
          <p>
            Tarayıcınızın ayarları üzerinden çerezleri kabul edebilir,
            reddedebilir veya silebilirsiniz. Çerezlerin devre dışı bırakılması
            durumunda sitenin bazı bölümleri beklendiği gibi çalışmayabilir.
          </p>

          <h2>İletişim</h2>
          <p>
            Çerez politikamıza ilişkin sorularınız için{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> adresinden bize
            ulaşabilirsiniz.
          </p>

          <p>
            <em>
              Bu metin örnek/taslak niteliğindedir; sitede kullanılan gerçek
              çerezlere göre güncellenmelidir.
            </em>
          </p>
        </div>
      </Section>
    </>
  );
}
