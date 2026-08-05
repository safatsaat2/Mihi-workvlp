"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { FieldShell, Input, Select, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initial: Values = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  topic: "Membership enquiry",
  message: "",
};

const topics = [
  "Membership enquiry",
  "Private office for a team",
  "Meeting room booking",
  "Event space hire",
  "Virtual office",
  "Something else",
];

export function ContactForm() {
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
    if (!values.firstName.trim()) nextErrors.firstName = "Please enter your first name.";
    if (!values.lastName.trim()) nextErrors.lastName = "Please enter your last name.";
    if (!EMAIL_PATTERN.test(values.email.trim()))
      nextErrors.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10)
      nextErrors.message = "Tell us a little more — at least ten characters.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus("loading");
    // Replace with a POST to your CRM, inbox or form service.
    await new Promise((resolve) => setTimeout(resolve, 800));
    setStatus("done");
    setValues(initial);
  }

  if (status === "done") {
    return (
      <div className="rounded-[22px] border border-cream-300 bg-cream-50 p-8 text-center sm:p-10">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-forest-700 text-cream-50">
          <Check className="size-5" strokeWidth={2.4} aria-hidden />
        </span>
        <h2 className="mt-5 font-serif text-[24px] text-forest-700">
          Message received
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-[14.5px] leading-relaxed text-ink-500">
          Thanks for getting in touch. Someone from the community team will
          reply within one business day.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/spaces" variant="outline">
            Explore the Building
          </Button>
          <Button onClick={() => setStatus("idle")} variant="ghost">
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[22px] border border-cream-300 bg-cream-50 p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldShell
          label="First name"
          htmlFor="contact-first"
          required
          error={errors.firstName}
        >
          <Input
            id="contact-first"
            name="firstName"
            autoComplete="given-name"
            placeholder="Jordan"
            value={values.firstName}
            invalid={Boolean(errors.firstName)}
            onChange={(event) => update("firstName", event.target.value)}
          />
        </FieldShell>

        <FieldShell
          label="Last name"
          htmlFor="contact-last"
          required
          error={errors.lastName}
        >
          <Input
            id="contact-last"
            name="lastName"
            autoComplete="family-name"
            placeholder="Reyes"
            value={values.lastName}
            invalid={Boolean(errors.lastName)}
            onChange={(event) => update("lastName", event.target.value)}
          />
        </FieldShell>

        <FieldShell label="Email" htmlFor="contact-email" required error={errors.email}>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jordan@company.com"
            value={values.email}
            invalid={Boolean(errors.email)}
            onChange={(event) => update("email", event.target.value)}
          />
        </FieldShell>

        <FieldShell label="Phone" htmlFor="contact-phone" hint="Optional">
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (415) 555-0100"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </FieldShell>

        <FieldShell
          label="What is this about?"
          htmlFor="contact-topic"
          className="sm:col-span-2"
        >
          <Select
            id="contact-topic"
            name="topic"
            value={values.topic}
            onChange={(event) => update("topic", event.target.value)}
          >
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </Select>
        </FieldShell>

        <FieldShell
          label="Message"
          htmlFor="contact-message"
          required
          error={errors.message}
          className="sm:col-span-2"
        >
          <Textarea
            id="contact-message"
            name="message"
            placeholder="Tell us how many people you are, when you would like to start, and anything the space needs to handle."
            value={values.message}
            invalid={Boolean(errors.message)}
            onChange={(event) => update("message", event.target.value)}
          />
        </FieldShell>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={status === "loading"}>
          {status === "loading" ? (
            <span className="flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Sending
            </span>
          ) : (
            "Send Message"
          )}
        </Button>
        <p className="text-[12.5px] text-ink-400">
          We reply within one business day. No marketing lists.
        </p>
      </div>
    </form>
  );
}
