import { Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site, telHref } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-700 text-white">
      {/* Dekoratif arka plan */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-navy-500/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-400/40 bg-navy-600/40 px-4 py-1.5 text-sm text-gold-300">
              <ShieldCheck className="h-4 w-4" />
              {site.bar} · {site.city}
            </span>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
              Haklarınızın yanında,
              <br />
              <span className="text-gold-400">sürecin her aşamasında.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100">
              Aile, ceza, iş ve icra hukuku alanlarında; dosyanızı özenle
              değerlendirip hukuki süreci açık bir iletişimle yürütüyoruz.
              Endişelerinizi dinliyor, atılacak adımları birlikte planlıyoruz.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/iletisim" variant="gold" size="lg">
                Ön Görüşme Talebi
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink
                href="/calisma-alanlari"
                variant="secondary"
                size="lg"
                className="border-navy-400/50 bg-transparent text-white hover:border-gold-400 hover:bg-navy-600/50"
              >
                Çalışma Alanları
              </ButtonLink>
            </div>

            <a
              href={telHref}
              className="mt-6 inline-flex items-center gap-2 text-sm text-navy-200 hover:text-gold-300"
            >
              <Phone className="h-4 w-4" />
              Telefonla ulaşın: {site.phoneDisplay}
            </a>
          </div>

          {/* Portre alanı (placeholder — müvekkilin profesyonel fotoğrafı gelince değişecek) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-navy-400/30 bg-gradient-to-b from-navy-600 to-navy-800 shadow-lift">
              <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-navy-700 font-serif text-3xl font-semibold text-gold-400">
                  AÇ
                </span>
                <span className="font-serif text-xl text-white">
                  {site.fullName}
                </span>
                <span className="text-sm text-navy-200">Avukat · {site.bar}</span>
                <span className="mt-2 rounded-full bg-navy-900/40 px-3 py-1 text-[11px] text-navy-300">
                  Profesyonel fotoğraf alanı
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
