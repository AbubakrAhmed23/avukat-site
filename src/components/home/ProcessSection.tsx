import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/content";

export function ProcessSection() {
  return (
    <Section className="bg-navy-700 text-white">
      <SectionHeading
        eyebrow="Nasıl Çalışıyoruz"
        title="Başvurudan sonuca, üç adımda"
        description="Süreç boyunca ne olacağını önceden bilmeniz için çalışma yöntemimizi şeffaf biçimde paylaşıyoruz."
        invert
      />
      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {processSteps.map((step, i) => (
          <Reveal key={step.title} delay={i * 100}>
            <div className="relative h-full rounded-card border border-navy-500/40 bg-navy-600/30 p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                  <step.icon className="h-6 w-6" />
                </span>
                <span className="font-serif text-4xl font-semibold text-navy-500/60">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-100">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
