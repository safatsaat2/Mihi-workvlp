import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  ornament?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  ornament = true,
  as: Tag = "h2",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-clay-600">
            <span aria-hidden className="size-1.5 rounded-full bg-clay-500" />
            {eyebrow}
          </span>
        </Reveal>
      ) : null}

      <Reveal delay={60}>
        <Tag
          className={cn(
            "text-[30px] leading-[1.15] sm:text-[38px] lg:text-[42px]",
            titleClassName,
          )}
        >
          {title}
        </Tag>
      </Reveal>

      {ornament ? (
        <Reveal delay={100}>
          <Ornament className={cn("mt-3", centered ? "mx-auto" : "")} />
        </Reveal>
      ) : null}

      {description ? (
        <Reveal delay={140}>
          <p
            className={cn(
              "mt-4 text-[15px] leading-relaxed text-ink-500",
              centered ? "mx-auto max-w-[36rem]" : "max-w-[34rem]",
              descriptionClassName,
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
