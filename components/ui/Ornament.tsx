import { cn } from "@/lib/utils";

/** Small hand-drawn style flourish that sits beneath centred section titles. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 92 10"
      fill="none"
      aria-hidden
      className={cn("h-2.5 w-[92px] text-clay-500", className)}
    >
      <path
        d="M1 5h32M59 5h32"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M38 5c2.4-2.6 4.6-3.9 8-3.9S51.6 2.4 54 5c-2.4 2.6-4.6 3.9-8 3.9S40.4 7.6 38 5Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="46" cy="5" r="1.4" fill="currentColor" />
    </svg>
  );
}
