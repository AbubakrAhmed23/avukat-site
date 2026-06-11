import { Scale, ShieldCheck, Clock, Landmark } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site, experienceYears } from "@/lib/site";

const items = [
  {
    icon: Landmark,
    value: site.bar,
    label: "Kayıtlı baro",
  },
  {
    icon: Clock,
    value: `${experienceYears}+ yıl`,
    label: "Mesleki deneyim",
  },
  {
    icon: Scale,
    value: "4 çalışma alanı",
    label: "Aile · Ceza · İş · İcra",
  },
  {
    icon: ShieldCheck,
    value: "Gizlilik",
    label: "Avukat–müvekkil sır saklama",
  },
];

export function TrustBar() {
  return (
    <div className="border-b border-line bg-cream">
      <Container className="py-8">
        <dl className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-600">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <dt className="font-serif text-base font-semibold text-navy-700">
                  {item.value}
                </dt>
                <dd className="text-xs text-muted">{item.label}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
