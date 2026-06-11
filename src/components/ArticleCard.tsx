import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { ArticleMeta } from "@/lib/blog";
import { formatDateTR } from "@/lib/blog";

export function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <Link
      href={`/makaleler/${article.slug}`}
      className="group flex flex-col rounded-card border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lift"
    >
      <div className="flex items-center gap-3 text-xs text-muted">
        <span className="rounded-full bg-navy-50 px-3 py-1 font-medium text-navy-600">
          {article.category}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {article.readingMinutes} dk
        </span>
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-navy-700 group-hover:text-navy-600">
        {article.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {article.description}
      </p>
      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="text-muted">{formatDateTR(article.date)}</span>
        <span className="inline-flex items-center gap-1 font-medium text-gold-700 group-hover:text-navy-700">
          Oku
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
