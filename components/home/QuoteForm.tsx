"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  location: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initial: Values = { firstName: "", lastName: "", email: "", location: "" };

const fieldClass =
  "w-full rounded-[10px] border border-white/12 bg-white/[0.07] px-3.5 py-2.5 text-[13px] text-cream-50 outline-none transition-colors duration-200 placeholder:text-cream-100/45 focus:border-clay-400 focus:bg-white/[0.12]";

export function QuoteForm() {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  function update(key: keyof Values, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Errors = {};
    if (!values.firstName.trim()) nextErrors.firstName = "Required";
    if (!values.lastName.trim()) nextErrors.lastName = "Required";
    if (!EMAIL_PATTERN.test(values.email.trim())) nextErrors.email = "Enter a valid email";
    if (!values.location.trim()) nextErrors.location = "Required";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus("loading");
    // Replace with a POST to your CRM or booking endpoint.
    await new Promise((resolve) => setTimeout(resolve, 800));
    setStatus("done");
    setValues(initial);
  }

  return (
    <div className="rounded-[20px] bg-forest-700 p-5 shadow-[0_30px_60px_-30px_rgba(11,27,20,0.85)] sm:p-6">
      <h2 className="font-serif text-[19px] leading-snug text-cream-50 sm:text-[21px]">
        Discover Your Next
        <br className="hidden sm:block" /> Workspace
      </h2>

      {status === "done" ? (
        <div className="mt-4 rounded-xl border border-clay-400/40 bg-clay-400/10 p-4 text-[13px] leading-relaxed text-cream-50">
          <span className="mb-2 flex size-8 items-center justify-center rounded-full bg-clay-400 text-forest-900">
            <Check className="size-4" strokeWidth={2.4} aria-hidden />
          </span>
          Thanks — a member of the community team will be in touch within one
          business day to arrange your visit.
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-3 block text-[12.5px] font-medium text-clay-300 underline-offset-4 hover:underline"
          >
            Send another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="quote-first" className="sr-only">
                First name
              </label>
              <input
                id="quote-first"
                name="firstName"
                autoComplete="given-name"
                placeholder="First Name"
                value={values.firstName}
                onChange={(event) => update("firstName", event.target.value)}
                aria-invalid={Boolean(errors.firstName) || undefined}
                className={cn(fieldClass, errors.firstName && "border-clay-400")}
              />
            </div>
            <div>
              <label htmlFor="quote-last" className="sr-only">
                Last name
              </label>
              <input
                id="quote-last"
                name="lastName"
                autoComplete="family-name"
                placeholder="Last Name"
                value={values.lastName}
                onChange={(event) => update("lastName", event.target.value)}
                aria-invalid={Boolean(errors.lastName) || undefined}
                className={cn(fieldClass, errors.lastName && "border-clay-400")}
              />
            </div>
          </div>

          <div>
            <label htmlFor="quote-email" className="sr-only">
              Email address
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email Address"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email) || undefined}
              className={cn(fieldClass, errors.email && "border-clay-400")}
            />
          </div>

          <div>
            <label htmlFor="quote-location" className="sr-only">
              Preferred location
            </label>
            <input
              id="quote-location"
              name="location"
              autoComplete="address-level2"
              placeholder="Location"
              value={values.location}
              onChange={(event) => update("location", event.target.value)}
              aria-invalid={Boolean(errors.location) || undefined}
              className={cn(fieldClass, errors.location && "border-clay-400")}
            />
          </div>

          {Object.values(errors).some(Boolean) ? (
            <p role="alert" className="text-[12px] text-clay-300">
              Please complete the highlighted fields.
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-clay-400 px-4 py-2.5 text-[13.5px] font-medium text-forest-900 transition-colors duration-300 hover:bg-clay-500 hover:text-white disabled:opacity-70"
          >
            {status === "loading" ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : null}
            Get Started
          </button>
        </form>
      )}
    </div>
  );
}
