import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PracticeAreaCard } from "@/components/PracticeAreaCard";
import { practiceAreas } from "@/lib/content";

export function PracticeAreasSection() {
  return (
    <Section className="bg-white">
      <SectionHeading
        eyebrow="Çalışma Alanları"
        title="Hukuki desteğe ihtiyaç duyduğunuz alanlar"
        description="Aşağıdaki alanlarda danışmanlık ve dava takibi hizmeti veriyoruz. Her alan, sürecin nasıl işlediğine dair bilgilendirici bir sayfa içerir."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {practiceAreas.map((area, i) => (
          <Reveal key={area.slug} delay={i * 80}>
            <PracticeAreaCard area={area} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
