"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setStatus("loading");
    // Swap this delay for a POST to your email provider (Mailchimp, Resend, …).
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("done");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("w-full", className)}>
      <div className="flex w-full flex-col gap-2.5 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "done") setStatus("idle");
            }}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error ? "newsletter-error" : undefined}
            className={cn(
              "h-12 w-full rounded-xl border bg-cream-50 px-4 text-sm text-forest-800 outline-none transition-colors duration-200 placeholder:text-ink-400",
              error ? "border-clay-500" : "border-transparent focus:border-clay-400",
            )}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-clay-400 px-6 text-sm font-medium text-forest-900 transition-colors duration-300 hover:bg-clay-500 hover:text-white disabled:opacity-70 sm:w-auto"
        >
          {status === "loading" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : status === "done" ? (
            <Check className="size-4" aria-hidden />
          ) : null}
          {status === "done" ? "Subscribed" : "Subscribe"}
        </button>
      </div>

      <p
        id="newsletter-error"
        role={error ? "alert" : undefined}
        aria-live="polite"
        className={cn(
          "mt-2 min-h-5 text-[12.5px]",
          error ? "text-clay-300" : "text-cream-100/60",
        )}
      >
        {error ??
          (status === "done"
            ? "Thanks — look out for our next dispatch."
            : "One short email a month. Unsubscribe any time.")}
      </p>
    </form>
  );
}
