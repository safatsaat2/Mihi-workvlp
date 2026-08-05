import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "outline" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-tight transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest-700 text-cream-50 hover:bg-forest-800 shadow-[0_10px_24px_-14px_rgba(20,50,36,0.9)] hover:shadow-[0_16px_30px_-14px_rgba(20,50,36,0.95)]",
  accent: "bg-clay-400 text-forest-900 hover:bg-clay-500 hover:text-white",
  outline:
    "border border-cream-300 bg-cream-50 text-forest-700 hover:border-forest-700/40 hover:bg-white",
  light:
    "bg-cream-50 text-forest-700 hover:bg-white shadow-[0_10px_24px_-16px_rgba(0,0,0,0.5)]",
  ghost: "text-forest-700 hover:text-clay-600",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Renders the circular arrow badge used on secondary actions. */
  withArrow?: boolean;
};

type ButtonAsLink = CommonProps & { href: string };
type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: undefined;
  };

function Label({
  children,
  withArrow,
  variant,
}: Pick<CommonProps, "children" | "withArrow" | "variant">) {
  return (
    <>
      <span>{children}</span>
      {withArrow ? (
        <span
          aria-hidden
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:rotate-45",
            variant === "primary" || variant === "accent"
              ? "bg-white/20 text-current"
              : "bg-clay-400 text-forest-900",
          )}
        >
          <ArrowUpRight className="size-3.5" strokeWidth={2.2} />
        </span>
      ) : null}
    </>
  );
}

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    withArrow,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);
  const label = (
    <Label withArrow={withArrow} variant={variant}>
      {children}
    </Label>
  );

  if (typeof rest.href === "string") {
    const { href } = rest;
    const isExternal = /^(https?:|mailto:|tel:|#)/.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {label}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {label}
    </button>
  );
}
