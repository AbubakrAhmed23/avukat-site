"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { mainNav } from "@/lib/content";
import { site, telHref } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-700 font-serif text-lg font-semibold text-gold-400">
              AÇ
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-base font-semibold text-navy-700 sm:text-lg">
                {site.fullName}
              </span>
              <span className="block text-xs tracking-wide text-muted">
                Hukuk Bürosu · {site.city}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-navy-700"
                      : "text-muted hover:text-navy-700",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={telHref}
              className="flex items-center gap-2 text-sm font-medium text-navy-700 hover:text-gold-600"
            >
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
            <ButtonLink href="/iletisim" variant="gold">
              Ön Görüşme Talebi
            </ButtonLink>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-navy-700 hover:bg-navy-50 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <Container className="py-4">
            <nav className="flex flex-col gap-1">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-navy-700 hover:bg-navy-50"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <ButtonLink href="/iletisim" variant="gold" size="lg" className="w-full">
                Ön Görüşme Talebi
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
