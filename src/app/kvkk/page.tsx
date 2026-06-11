import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "KVKK Aydınlatma Metni",
  description:
    "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.",
  path: "/kvkk",
});

export default function KvkkPage() {
  return (
    <>
      <PageHero
        title="KVKK Aydınlatma Metni"
        breadcrumbs={[{ name: "Ana Sayfa", href: "/" }, { name: "KVKK" }]}
      />
      <Section className="bg-white">
        <div className="prose-legal mx-auto max-w-3xl">
          <p>
            İşbu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu
            (&ldquo;KVKK&rdquo;) kapsamında, {site.fullName}
            (&ldquo;Veri Sorumlusu&rdquo;) tarafından, bu internet sitesi
            aracılığıyla iletilen kişisel verilerin işlenmesine ilişkin olarak
            ilgili kişileri bilgilendirmek amacıyla hazırlanmıştır.
          </p>

          <h2>1. İşlenen Kişisel Veriler</h2>
          <p>
            İletişim formu aracılığıyla tarafımıza ilettiğiniz ad-soyad, telefon
            numarası, e-posta adresi ve mesaj içeriğindeki bilgiler işlenmektedir.
          </p>

          <h2>2. Kişisel Verilerin İşlenme Amaçları</h2>
          <ul>
            <li>Talep ve sorularınıza yanıt verilmesi,</li>
            <li>Ön görüşme taleplerinin değerlendirilmesi ve iletişim kurulması,</li>
            <li>Yasal yükümlülüklerin yerine getirilmesi.</li>
          </ul>

          <h2>3. Kişisel Verilerin Aktarılması</h2>
          <p>
            Kişisel verileriniz, hukuki yükümlülüklerin yerine getirilmesi
            haricinde üçüncü kişilerle paylaşılmaz. Verileriniz, yalnızca yukarıda
            belirtilen amaçlarla ve ilgili mevzuatın öngördüğü sınırlar dahilinde
            işlenir.
          </p>

          <h2>4. Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi</h2>
          <p>
            Kişisel verileriniz, internet sitesindeki iletişim formu aracılığıyla
            elektronik ortamda, KVKK&rsquo;nın 5. maddesinde belirtilen
            &ldquo;ilgili kişinin temel hak ve özgürlüklerine zarar vermemek
            kaydıyla veri sorumlusunun meşru menfaati&rdquo; ve
            &ldquo;açık rıza&rdquo; hukuki sebeplerine dayanılarak işlenmektedir.
          </p>

          <h2>5. İlgili Kişinin Hakları</h2>
          <p>
            KVKK&rsquo;nın 11. maddesi uyarınca; kişisel verilerinizin işlenip
            işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme,
            işlenme amacını öğrenme, eksik veya yanlış işlenmişse düzeltilmesini
            isteme, kanunda öngörülen şartlar çerçevesinde silinmesini veya yok
            edilmesini isteme ve işlemeye itiraz etme haklarına sahipsiniz.
            Taleplerinizi{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> adresine
            iletebilirsiniz.
          </p>

          <h2>6. İletişim</h2>
          <p>
            Veri Sorumlusu: {site.fullName}
            <br />
            E-posta: {site.email}
            <br />
            Adres: {site.addressLine}, {site.addressDistrictCity}
          </p>

          <p>
            <em>
              Bu metin örnek/taslak niteliğindedir ve yayına alınmadan önce
              güncel mevzuata ve büro koşullarına göre gözden geçirilmelidir.
            </em>
          </p>
        </div>
      </Section>
    </>
  );
}
