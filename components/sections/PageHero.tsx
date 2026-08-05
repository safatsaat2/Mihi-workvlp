import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Ornament } from "@/components/ui/Ornament";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  breadcrumbs = [],
  titleSize = "lg",
  children,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  breadcrumbs?: Crumb[];
  /** Long editorial titles read better one step down from the display size. */
  titleSize?: "lg" | "md";
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-12 pt-10 lg:pb-16 lg:pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[16%] -top-[70%] hidden aspect-square w-[62%] rounded-full bg-cream-200/70 lg:block"
      />

      <Container className="relative">
        {breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-ink-400">
              <li>
                <Link href="/" className="transition-colors hover:text-clay-600">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5" aria-hidden />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-clay-600"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="line-clamp-1 max-w-[16rem] text-forest-700 sm:max-w-none">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="max-w-3xl">
          {eyebrow ? (
            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-clay-600">
                <span aria-hidden className="size-1.5 rounded-full bg-clay-500" />
                {eyebrow}
              </span>
            </Reveal>
          ) : null}

          <Reveal delay={60}>
            <h1
              className={cn(
                "font-serif tracking-[-0.015em]",
                titleSize === "lg"
                  ? "text-[38px] leading-[1.05] sm:text-[52px] lg:text-[62px]"
                  : "text-[30px] leading-[1.15] sm:text-[38px] lg:text-[46px]",
              )}
            >
              {title}
              {accent ? (
                <span className="block text-clay-500">{accent}</span>
              ) : null}
            </h1>
          </Reveal>

          <Reveal delay={100}>
            <Ornament className="mt-4" />
          </Reveal>

          {description ? (
            <Reveal delay={140}>
              <p className="mt-5 max-w-[42rem] text-[15px] leading-relaxed text-ink-500">
                {description}
              </p>
            </Reveal>
          ) : null}

          {children ? (
            <Reveal delay={180}>
              <div className="mt-8">{children}</div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
