import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site, telHref, whatsappHref } from "@/lib/site";

export function ContactCta() {
  return (
    <section className="bg-white pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy-700 px-8 py-14 text-center text-white sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-navy-500/40 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Durumunuzu birlikte değerlendirelim
            </h2>
            <p className="mt-4 text-lg text-navy-100">
              Sorularınızı dinlemek ve hukuki süreçle ilgili genel bir
              değerlendirme paylaşmak için bir ön görüşme planlayabiliriz.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/iletisim" variant="gold" size="lg">
                Ön Görüşme Talebi
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink
                href={whatsappHref}
                external
                size="lg"
                variant="secondary"
                className="border-navy-400/50 bg-transparent text-white hover:border-gold-400 hover:bg-navy-600/50"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </ButtonLink>
            </div>
            <a
              href={telHref}
              className="mt-6 inline-flex items-center gap-2 text-sm text-navy-200 hover:text-gold-300"
            >
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
