"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { testimonials } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const goTo = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => window.clearInterval(timer);
  }, [count, paused]);

  const active = testimonials[index];

  return (
    <section className="bg-cream-200 py-16 lg:py-24" aria-label="Member testimonials">
      <Container>
        <SectionHeading
          title="What Our Clients Say About Us"
          description="Two hundred people share this building. Here is what a few of them make of it."
        />

        <div
          className="relative mx-auto mt-11 max-w-4xl lg:mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            className="rounded-[22px] border border-cream-300 bg-cream-50 p-5 shadow-[0_28px_60px_-40px_rgba(20,50,36,0.55)] sm:p-7"
            aria-live="polite"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:gap-7">
              <div className="relative size-[104px] shrink-0 overflow-hidden rounded-[16px] bg-cream-200 sm:size-[128px]">
                <Image
                  key={active.avatar}
                  src={active.avatar}
                  alt={active.name}
                  fill
                  sizes="128px"
                  className="animate-fade-up object-cover"
                />
              </div>

              <figure className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <figcaption>
                    <p className="font-serif text-[17px] text-forest-700">
                      {active.name}
                    </p>
                    <p className="text-[12.5px] text-ink-400">{active.role}</p>
                  </figcaption>
                  <div className="flex items-center gap-3">
                    <Stars rating={active.rating} />
                    <Quote
                      aria-hidden
                      className="size-7 rotate-180 text-clay-300"
                      strokeWidth={1.4}
                    />
                  </div>
                </div>

                <blockquote className="mt-3 text-[14.5px] leading-relaxed text-ink-500">
                  {active.quote}
                </blockquote>
              </figure>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {testimonials.map((testimonial, dotIndex) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => goTo(dotIndex)}
                  aria-label={`Show testimonial from ${testimonial.name}`}
                  aria-current={dotIndex === index}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    dotIndex === index
                      ? "w-7 bg-forest-700"
                      : "w-1.5 bg-forest-700/25 hover:bg-forest-700/50",
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous testimonial"
                className="flex size-10 items-center justify-center rounded-full border border-cream-300 bg-cream-50 text-forest-700 transition-colors duration-300 hover:border-forest-700 hover:bg-forest-700 hover:text-cream-50"
              >
                <ArrowLeft className="size-4" strokeWidth={1.9} />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next testimonial"
                className="flex size-10 items-center justify-center rounded-full border border-cream-300 bg-cream-50 text-forest-700 transition-colors duration-300 hover:border-forest-700 hover:bg-forest-700 hover:text-cream-50"
              >
                <ArrowRight className="size-4" strokeWidth={1.9} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
