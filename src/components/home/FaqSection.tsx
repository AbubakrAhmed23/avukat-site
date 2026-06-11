import { Section, SectionHeading } from "@/components/ui/Section";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faqs } from "@/lib/content";

export function FaqSection() {
  return (
    <Section className="bg-cream">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Sık Sorulan Sorular"
            title="Aklınızdaki soruların yanıtı"
            description="Süreç, vekâlet ve gizlilik gibi en çok merak edilen konulara dair genel bilgiler. Sorunuz buradaysa hemen, değilse iletişim sayfasından ulaşabilirsiniz."
          />
        </div>
        <div className="lg:col-span-7">
          <FaqAccordion faqs={faqs} />
        </div>
      </div>
    </Section>
  );
}
