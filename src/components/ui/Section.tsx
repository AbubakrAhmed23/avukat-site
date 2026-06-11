import { cn } from "@/lib/cn";
import { Container } from "./Container";

export function Section({
  className,
  containerClassName,
  id,
  children,
}: {
  className?: string;
  containerClassName?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em]",
            invert ? "text-gold-400" : "text-gold-600",
          )}
        >
          <span className="h-px w-6 bg-gold-500" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-serif text-3xl font-semibold leading-tight sm:text-4xl",
          invert ? "text-white" : "text-navy-700",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            invert ? "text-navy-100" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
