"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { GalleryItem } from "@/lib/data/home";
import { cn } from "@/lib/utils";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (direction: number) =>
      setActive((current) =>
        current === null
          ? null
          : (current + direction + items.length) % items.length,
      ),
    [items.length],
  );

  useEffect(() => {
    if (active === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active, close, step]);

  const current = active === null ? null : items[active];

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {items.map((item, index) => (
          <li
            key={item.caption}
            className={cn(index % 5 === 0 && "lg:col-span-2 lg:row-span-1")}
          >
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open ${item.caption} in full size`}
              className={cn(
                "group relative block w-full overflow-hidden rounded-[18px] bg-cream-200",
                index % 5 === 0 ? "aspect-[16/9]" : "aspect-[4/3.2]",
              )}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 bg-forest-950/0 transition-colors duration-300 group-hover:bg-forest-950/25" />
              <span className="absolute right-3.5 top-3.5 flex size-9 items-center justify-center rounded-full bg-cream-50/90 text-forest-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="size-4" strokeWidth={1.8} aria-hidden />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/80 to-transparent p-4 pt-10 text-left text-[13px] font-medium text-cream-50">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-950/92 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={close}
            className="absolute inset-0 cursor-zoom-out"
          />

          <div className="relative z-10 w-full max-w-5xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-forest-900">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="animate-fade-up object-contain"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-[13.5px] text-cream-100/80">
                {current.caption}
                <span className="ml-2 text-cream-100/45">
                  {(active ?? 0) + 1} / {items.length}
                </span>
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="flex size-10 items-center justify-center rounded-full border border-cream-100/25 text-cream-50 transition-colors hover:bg-cream-50 hover:text-forest-800"
                >
                  <ArrowLeft className="size-4" strokeWidth={1.9} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="flex size-10 items-center justify-center rounded-full border border-cream-100/25 text-cream-50 transition-colors hover:bg-cream-50 hover:text-forest-800"
                >
                  <ArrowRight className="size-4" strokeWidth={1.9} />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute right-4 top-4 z-20 flex size-11 items-center justify-center rounded-full border border-cream-100/25 text-cream-50 transition-colors hover:bg-cream-50 hover:text-forest-800 sm:right-8 sm:top-8"
          >
            <X className="size-5" strokeWidth={1.9} />
          </button>
        </div>
      ) : null}
    </>
  );
}
