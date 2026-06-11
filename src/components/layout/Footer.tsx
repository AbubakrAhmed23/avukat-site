import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { mainNav, practiceAreas } from "@/lib/content";
import { site, telHref, mailHref } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-navy-800 text-navy-100">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-700 font-serif text-lg font-semibold text-gold-400">
                AÇ
              </span>
              <span className="font-serif text-lg font-semibold text-white">
                {site.fullName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-navy-200">
              {site.bar} üyesi. Hukuki süreçlerinizde danışmanlık ve dava takibi
              hizmetleri.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-400">
              Sayfalar
            </h3>
            <ul className="space-y-2.5 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-navy-200 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice areas */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-400">
              Çalışma Alanları
            </h3>
            <ul className="space-y-2.5 text-sm">
              {practiceAreas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/calisma-alanlari/${a.slug}`}
                    className="text-navy-200 hover:text-white"
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-400">
              İletişim
            </h3>
            <ul className="space-y-3 text-sm text-navy-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span>
                  {site.addressLine}
                  <br />
                  {site.addressDistrictCity}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                <a href={telHref} className="hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-500" />
                <a href={mailHref} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-gold-500" />
                <span>{site.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-navy-700 pt-6 text-xs text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.fullName}. Tüm hakları saklıdır.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/kvkk" className="hover:text-white">
              KVKK Aydınlatma Metni
            </Link>
            <Link href="/cerez-politikasi" className="hover:text-white">
              Çerez Politikası
            </Link>
          </div>
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-navy-400">
          Bu internet sitesi yalnızca bilgilendirme amaçlıdır; hiçbir içeriği
          reklam, teklif veya hukuki danışmanlık niteliği taşımaz. Site,
          Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği'ne uygun olarak
          hazırlanmıştır.
        </p>
      </Container>
    </footer>
  );
}
