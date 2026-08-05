"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { plans } from "@/lib/data/pricing";
import { cn } from "@/lib/utils";

export function PricingPlans() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      <div className="flex flex-col items-center gap-3">
        <div
          role="radiogroup"
          aria-label="Billing period"
          className="inline-flex items-center rounded-full border border-cream-300 bg-cream-50 p-1"
        >
          {(
            [
              { value: false, label: "Monthly" },
              { value: true, label: "Yearly" },
            ] as const
          ).map((option) => (
            <button
              key={option.label}
              type="button"
              role="radio"
              aria-checked={yearly === option.value}
              onClick={() => setYearly(option.value)}
              className={cn(
                "rounded-full px-5 py-2 text-[13.5px] font-medium transition-colors duration-300",
                yearly === option.value
                  ? "bg-forest-700 text-cream-50"
                  : "text-forest-700 hover:text-clay-600",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="text-[12.5px] text-ink-400">
          Pay yearly and get two months free on every plan.
        </p>
      </div>

      <ul className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = yearly ? Math.round(plan.yearly / 12) : plan.monthly;

          return (
            <li key={plan.name}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-[24px] border p-7 transition-shadow duration-300",
                  plan.featured
                    ? "border-forest-700 bg-forest-700 shadow-[0_36px_70px_-40px_rgba(20,50,36,0.8)]"
                    : "border-cream-300 bg-cream-50 hover:shadow-[0_28px_60px_-40px_rgba(20,50,36,0.5)]",
                )}
              >
                {plan.featured ? (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-clay-400 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900">
                    Most popular
                  </span>
                ) : null}

                <h3
                  className={cn(
                    "font-serif text-[22px]",
                    plan.featured ? "text-cream-50" : "text-forest-700",
                  )}
                >
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "mt-1.5 text-[13.5px] leading-relaxed",
                    plan.featured ? "text-cream-100/65" : "text-ink-500",
                  )}
                >
                  {plan.tagline}
                </p>

                <p className="mt-6 flex items-end gap-1.5">
                  <span
                    className={cn(
                      "font-serif text-[40px] leading-none",
                      plan.featured ? "text-cream-50" : "text-forest-700",
                    )}
                  >
                    ${price}
                  </span>
                  <span
                    className={cn(
                      "pb-1 text-[13px]",
                      plan.featured ? "text-cream-100/60" : "text-ink-400",
                    )}
                  >
                    /month {plan.unit}
                  </span>
                </p>
                <p
                  className={cn(
                    "mt-1 text-[12.5px]",
                    plan.featured ? "text-cream-100/50" : "text-ink-400",
                  )}
                >
                  {yearly
                    ? `Billed $${plan.yearly.toLocaleString()} yearly`
                    : "Billed monthly, cancel with notice"}
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t pt-6 text-[14px] leading-relaxed"
                  style={{
                    borderColor: plan.featured
                      ? "rgba(253,251,247,0.14)"
                      : "var(--color-cream-300)",
                  }}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className={cn(
                          "mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full",
                          plan.featured
                            ? "bg-clay-400 text-forest-900"
                            : "bg-forest-700 text-cream-50",
                        )}
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className={plan.featured ? "text-cream-100/80" : "text-ink-500"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Button
                    href={plan.cta.href}
                    variant={plan.featured ? "accent" : "primary"}
                    size="lg"
                    className="w-full"
                  >
                    {plan.cta.label}
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
