import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PracticeArea } from "@/lib/content";

export function PracticeAreaCard({ area }: { area: PracticeArea }) {
  const Icon = area.icon;
  return (
    <Link
      href={`/calisma-alanlari/${area.slug}`}
      className="group relative flex flex-col rounded-card border border-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lift"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-600 transition-colors group-hover:bg-navy-700 group-hover:text-gold-400">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 font-serif text-xl font-semibold text-navy-700">
        {area.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {area.summary}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold-700 transition-colors group-hover:text-navy-700">
        Detaylı bilgi
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
