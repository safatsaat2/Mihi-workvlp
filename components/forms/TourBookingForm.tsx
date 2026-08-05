"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { FieldShell, Input, Select, Textarea } from "@/components/ui/Field";
import { useIsClient } from "@/lib/use-is-client";
import { cn } from "@/lib/utils";

export type TourBooking = {
  reference: string;
  interest: string;
  teamSize: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
};

export const TOUR_STORAGE_KEY = "workvlp:tour-booking";

const interests = [
  { value: "flex-desk", label: "Flex Desk", hint: "Hot desk, weekdays" },
  { value: "dedicated-desk", label: "Dedicated Desk", hint: "Your own desk, 24/7" },
  { value: "private-office", label: "Private Office", hint: "A lockable suite" },
  { value: "meeting-rooms", label: "Meeting Rooms", hint: "Book by the hour" },
  { value: "virtual-office", label: "Virtual Office", hint: "Address & mail" },
  { value: "day-pass", label: "Day Pass", hint: "Just visiting" },
];

const teamSizes = ["Just me", "2 – 5 people", "6 – 15 people", "16 – 40 people", "40+ people"];
const times = ["10:00 AM", "3:00 PM"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const steps = ["What you need", "Pick a slot", "Your details"] as const;

function nextWeekdays(count: number) {
  const days: { value: string; weekday: string; day: string; month: string }[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const weekday = cursor.getDay();
    if (weekday !== 0 && weekday !== 6) {
      days.push({
        value: cursor.toISOString().slice(0, 10),
        weekday: cursor.toLocaleDateString("en-US", { weekday: "short" }),
        day: cursor.toLocaleDateString("en-US", { day: "numeric" }),
        month: cursor.toLocaleDateString("en-US", { month: "short" }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}

function makeReference() {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `WVL-${new Date().getFullYear()}-${random}`;
}

export function TourBookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");

  const isClient = useIsClient();

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [interest, setInterest] = useState(
    interests.some((item) => item.value === planParam) ? (planParam as string) : "flex-desk",
  );
  const [teamSize, setTeamSize] = useState(teamSizes[0]);
  const [chosenDate, setChosenDate] = useState("");
  const [time, setTime] = useState(times[0]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  // Generated after hydration so the slots are never stale from build time.
  const days = useMemo(() => (isClient ? nextWeekdays(8) : []), [isClient]);
  const date = chosenDate || days[0]?.value || "";

  const selectedInterest = useMemo(
    () => interests.find((item) => item.value === interest),
    [interest],
  );

  const prettyDate = useMemo(() => {
    if (!date) return "";
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }, [date]);

  function goNext() {
    if (step === 1 && !date) {
      setErrors({ date: "Choose a day for your visit." });
      return;
    }
    setErrors({});
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!firstName.trim()) nextErrors.firstName = "Please enter your first name.";
    if (!lastName.trim()) nextErrors.lastName = "Please enter your last name.";
    if (!EMAIL_PATTERN.test(email.trim()))
      nextErrors.email = "Please enter a valid email address.";
    if (!date) nextErrors.date = "Choose a day for your visit.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    // Replace with a POST to your booking backend.
    await new Promise((resolve) => setTimeout(resolve, 800));

    const booking: TourBooking = {
      reference: makeReference(),
      interest: selectedInterest?.label ?? "Flex Desk",
      teamSize,
      date: prettyDate,
      time,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
    };

    try {
      window.sessionStorage.setItem(TOUR_STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // Storage can be unavailable in private browsing — the confirmation page copes.
    }

    router.push("/book-a-tour/confirmation");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[24px] border border-cream-300 bg-cream-50 p-6 sm:p-8"
    >
      {/* Progress */}
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {steps.map((label, index) => (
          <li key={label} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => index < step && setStep(index)}
              disabled={index > step}
              className={cn(
                "flex items-center gap-2 text-[13px] font-medium transition-colors",
                index === step
                  ? "text-forest-700"
                  : index < step
                    ? "text-clay-600 hover:text-forest-700"
                    : "cursor-default text-ink-400",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "flex size-6 items-center justify-center rounded-full text-[11px] font-semibold transition-colors",
                  index === step
                    ? "bg-forest-700 text-cream-50"
                    : index < step
                      ? "bg-clay-400 text-forest-900"
                      : "border border-cream-300 text-ink-400",
                )}
              >
                {index < step ? <Check className="size-3" strokeWidth={3} /> : index + 1}
              </span>
              {label}
            </button>
            {index < steps.length - 1 ? (
              <span aria-hidden className="hidden h-px w-6 bg-cream-300 sm:block" />
            ) : null}
          </li>
        ))}
      </ol>

      <div className="mt-7 border-t border-cream-300 pt-7">
        {/* Step 1 */}
        {step === 0 ? (
          <div>
            <h2 className="font-serif text-[22px] text-forest-700">
              What are you looking for?
            </h2>
            <fieldset className="mt-5">
              <legend className="sr-only">Choose a workspace type</legend>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {interests.map((item) => (
                  <label
                    key={item.value}
                    className={cn(
                      "flex cursor-pointer flex-col rounded-[16px] border p-4 transition-colors duration-200",
                      interest === item.value
                        ? "border-forest-700 bg-forest-700 text-cream-50"
                        : "border-cream-300 bg-cream-100 hover:border-clay-400",
                    )}
                  >
                    <input
                      type="radio"
                      name="interest"
                      value={item.value}
                      checked={interest === item.value}
                      onChange={() => setInterest(item.value)}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        "font-serif text-[16.5px]",
                        interest === item.value ? "text-cream-50" : "text-forest-700",
                      )}
                    >
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 text-[12.5px]",
                        interest === item.value ? "text-cream-100/65" : "text-ink-400",
                      )}
                    >
                      {item.hint}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 max-w-sm">
              <FieldShell label="How many of you?" htmlFor="tour-team">
                <Select
                  id="tour-team"
                  value={teamSize}
                  onChange={(event) => setTeamSize(event.target.value)}
                >
                  {teamSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </Select>
              </FieldShell>
            </div>
          </div>
        ) : null}

        {/* Step 2 */}
        {step === 1 ? (
          <div>
            <h2 className="font-serif text-[22px] text-forest-700">
              When suits you?
            </h2>
            <p className="mt-1.5 text-[13.5px] text-ink-500">
              Tours run every weekday and take about twenty minutes.
            </p>

            <fieldset className="mt-5">
              <legend className="mb-3 text-[13px] font-medium text-forest-700">
                Choose a day
              </legend>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
                {days.map((day) => (
                  <label
                    key={day.value}
                    className={cn(
                      "flex cursor-pointer flex-col items-center rounded-[14px] border px-2 py-3 text-center transition-colors duration-200",
                      date === day.value
                        ? "border-forest-700 bg-forest-700 text-cream-50"
                        : "border-cream-300 bg-cream-100 hover:border-clay-400",
                    )}
                  >
                    <input
                      type="radio"
                      name="date"
                      value={day.value}
                      checked={date === day.value}
                      onChange={() => {
                        setChosenDate(day.value);
                        setErrors({});
                      }}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        "text-[11px] uppercase tracking-[0.1em]",
                        date === day.value ? "text-cream-100/70" : "text-ink-400",
                      )}
                    >
                      {day.weekday}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[20px] leading-tight",
                        date === day.value ? "text-cream-50" : "text-forest-700",
                      )}
                    >
                      {day.day}
                    </span>
                    <span
                      className={cn(
                        "text-[11px]",
                        date === day.value ? "text-cream-100/70" : "text-ink-400",
                      )}
                    >
                      {day.month}
                    </span>
                  </label>
                ))}
              </div>
              {errors.date ? (
                <p role="alert" className="mt-2 text-[12.5px] font-medium text-clay-600">
                  {errors.date}
                </p>
              ) : null}
            </fieldset>

            <fieldset className="mt-6">
              <legend className="mb-3 text-[13px] font-medium text-forest-700">
                Choose a time
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {times.map((slot) => (
                  <label
                    key={slot}
                    className={cn(
                      "cursor-pointer rounded-full border px-5 py-2.5 text-[13.5px] font-medium transition-colors duration-200",
                      time === slot
                        ? "border-forest-700 bg-forest-700 text-cream-50"
                        : "border-cream-300 bg-cream-100 text-forest-700 hover:border-clay-400",
                    )}
                  >
                    <input
                      type="radio"
                      name="time"
                      value={slot}
                      checked={time === slot}
                      onChange={() => setTime(slot)}
                      className="sr-only"
                    />
                    {slot}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}

        {/* Step 3 */}
        {step === 2 ? (
          <div>
            <h2 className="font-serif text-[22px] text-forest-700">
              Where should we send the confirmation?
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <FieldShell label="First name" htmlFor="tour-first" required error={errors.firstName}>
                <Input
                  id="tour-first"
                  autoComplete="given-name"
                  placeholder="Jordan"
                  value={firstName}
                  invalid={Boolean(errors.firstName)}
                  onChange={(event) => setFirstName(event.target.value)}
                />
              </FieldShell>

              <FieldShell label="Last name" htmlFor="tour-last" required error={errors.lastName}>
                <Input
                  id="tour-last"
                  autoComplete="family-name"
                  placeholder="Reyes"
                  value={lastName}
                  invalid={Boolean(errors.lastName)}
                  onChange={(event) => setLastName(event.target.value)}
                />
              </FieldShell>

              <FieldShell label="Email" htmlFor="tour-email" required error={errors.email}>
                <Input
                  id="tour-email"
                  type="email"
                  autoComplete="email"
                  placeholder="jordan@company.com"
                  value={email}
                  invalid={Boolean(errors.email)}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </FieldShell>

              <FieldShell label="Phone" htmlFor="tour-phone" hint="Optional">
                <Input
                  id="tour-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 (415) 555-0100"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </FieldShell>

              <FieldShell
                label="Anything we should know?"
                htmlFor="tour-notes"
                hint="Accessibility needs, a specific room you want to see, parking…"
                className="sm:col-span-2"
              >
                <Textarea
                  id="tour-notes"
                  placeholder="We would like to see the boardroom and the private suites on level three."
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="min-h-24"
                />
              </FieldShell>
            </div>

            <div className="mt-6 rounded-[16px] border border-cream-300 bg-cream-100 p-5">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-clay-600">
                Your visit
              </h3>
              <ul className="mt-3 space-y-1.5 text-[14px] text-ink-500">
                <li>
                  <span className="text-ink-400">Interested in: </span>
                  <span className="font-medium text-forest-700">
                    {selectedInterest?.label}
                  </span>
                </li>
                <li>
                  <span className="text-ink-400">Team size: </span>
                  <span className="font-medium text-forest-700">{teamSize}</span>
                </li>
                <li>
                  <span className="text-ink-400">When: </span>
                  <span className="font-medium text-forest-700">
                    {prettyDate || "—"} at {time}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        ) : null}
      </div>

      {/* Controls */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-cream-300 pt-6">
        <button
          type="button"
          onClick={() => setStep((current) => Math.max(current - 1, 0))}
          disabled={step === 0}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-cream-300 px-5 py-2.5 text-[13.5px] font-medium transition-colors duration-300",
            step === 0
              ? "cursor-not-allowed text-ink-400 opacity-50"
              : "text-forest-700 hover:border-forest-700",
          )}
        >
          <ArrowLeft className="size-4" strokeWidth={2} aria-hidden />
          Back
        </button>

        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-6 py-3 text-sm font-medium text-cream-50 transition-colors duration-300 hover:bg-forest-800"
          >
            Continue
            <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-6 py-3 text-sm font-medium text-cream-50 transition-colors duration-300 hover:bg-forest-800 disabled:opacity-70"
          >
            {submitting ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : null}
            Confirm Booking
          </button>
        )}
      </div>
    </form>
  );
}
