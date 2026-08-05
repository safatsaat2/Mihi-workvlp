import { highlights } from "@/lib/data/home";
import { cn } from "@/lib/utils";

export function HighlightStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-cream-300 bg-cream-50 px-3 py-5 shadow-[0_24px_50px_-32px_rgba(20,50,36,0.45)] sm:px-4",
        className,
      )}
    >
      <ul className="grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-4">
        {highlights.map((item, index) => (
          <li
            key={item.title}
            className={cn(
              "flex items-center gap-2.5 px-2 sm:px-3",
              index > 0 && "sm:border-l sm:border-cream-300",
            )}
          >
            <item.icon
              className="size-[18px] shrink-0 text-clay-500"
              strokeWidth={1.6}
              aria-hidden
            />
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold leading-tight text-forest-800">
                {item.title}
              </p>
              <p className="truncate text-[11px] leading-tight text-ink-400">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
