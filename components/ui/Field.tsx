import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

const toneStyles: Record<Tone, string> = {
  light:
    "border-cream-300 bg-white text-forest-800 placeholder:text-ink-400 focus:border-forest-600",
  dark: "border-white/12 bg-white/10 text-cream-50 placeholder:text-cream-100/55 focus:border-clay-400",
};

const controlBase =
  "w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors duration-200 disabled:opacity-60";

export function FieldShell({
  label,
  htmlFor,
  error,
  hint,
  tone = "light",
  required,
  className,
  children,
}: {
  label?: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  tone?: Tone;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? (
        <label
          htmlFor={htmlFor}
          className={cn(
            "text-[13px] font-medium",
            tone === "dark" ? "text-cream-100/80" : "text-forest-700",
          )}
        >
          {label}
          {required ? (
            <span className="ml-0.5 text-clay-500" aria-hidden>
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <p className="text-[12.5px] font-medium text-clay-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p
          className={cn(
            "text-[12.5px]",
            tone === "dark" ? "text-cream-100/60" : "text-ink-400",
          )}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input({
  tone = "light",
  className,
  invalid,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { tone?: Tone; invalid?: boolean }) {
  return (
    <input
      {...props}
      aria-invalid={invalid || undefined}
      className={cn(
        controlBase,
        toneStyles[tone],
        invalid && "border-clay-500",
        className,
      )}
    />
  );
}

export function Textarea({
  tone = "light",
  className,
  invalid,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  tone?: Tone;
  invalid?: boolean;
}) {
  return (
    <textarea
      {...props}
      aria-invalid={invalid || undefined}
      className={cn(
        controlBase,
        toneStyles[tone],
        "min-h-32 resize-y",
        invalid && "border-clay-500",
        className,
      )}
    />
  );
}

export function Select({
  tone = "light",
  className,
  invalid,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  tone?: Tone;
  invalid?: boolean;
}) {
  return (
    <select
      {...props}
      aria-invalid={invalid || undefined}
      className={cn(
        controlBase,
        toneStyles[tone],
        "appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10",
        tone === "light"
          ? "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231a4232%22 stroke-width=%222%22 stroke-linecap=%22round%22><path d=%22m6 9 6 6 6-6%22/></svg>')]"
          : "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23fdfbf7%22 stroke-width=%222%22 stroke-linecap=%22round%22><path d=%22m6 9 6 6 6-6%22/></svg>')]",
        invalid && "border-clay-500",
        className,
      )}
    >
      {children}
    </select>
  );
}
