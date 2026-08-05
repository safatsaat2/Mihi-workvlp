import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        aria-hidden
        className={cn(
          "flex size-8 items-center justify-center rounded-full font-serif text-[15px] leading-none transition-transform duration-300 group-hover:scale-105",
          tone === "dark"
            ? "bg-forest-700 text-cream-50"
            : "bg-cream-50 text-forest-800",
        )}
      >
        W
      </span>
      <span
        className={cn(
          "text-[18px] font-semibold tracking-tight",
          tone === "dark" ? "text-forest-800" : "text-cream-50",
        )}
      >
        {site.name}
      </span>
    </Link>
  );
}
