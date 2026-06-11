import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";

export type Crumb = { name: string; href?: string };

export function PageHero({
  title,
  description,
  breadcrumbs,
}: {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy-700 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-navy-500/40 blur-3xl" />
        <div className="absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
      </div>
      <Container className="relative py-16 sm:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-navy-200">
            {breadcrumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-navy-400" />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-gold-300">
                    {c.name}
                  </Link>
                ) : (
                  <span className="text-gold-300">{c.name}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-100">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
