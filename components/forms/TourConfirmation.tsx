"use client";

import { useMemo } from "react";
import { CalendarDays, Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TOUR_STORAGE_KEY } from "@/components/forms/TourBookingForm";
import type { TourBooking } from "@/components/forms/TourBookingForm";
import { useIsClient } from "@/lib/use-is-client";
import { site } from "@/lib/site";

function readBooking(): TourBooking | null {
  try {
    const raw = window.sessionStorage.getItem(TOUR_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as TourBooking) : null;
  } catch {
    return null;
  }
}

export function TourConfirmation() {
  const isClient = useIsClient();
  const booking = useMemo(() => (isClient ? readBooking() : null), [isClient]);

  if (!isClient) {
    return (
      <div className="h-[420px] animate-pulse rounded-[24px] border border-cream-300 bg-cream-100" />
    );
  }

  if (!booking) {
    return (
      <div className="rounded-[24px] border border-dashed border-cream-400 bg-cream-100 p-10 text-center">
        <h1 className="font-serif text-[26px] text-forest-700">
          No booking to show
        </h1>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-ink-500">
          We could not find a recent tour booking in this browser session. If
          you already booked, check your inbox for the confirmation email.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/book-a-tour" size="lg">
            Book a Tour
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-cream-300 bg-cream-50">
      <div className="border-b border-cream-300 bg-forest-700 px-6 py-10 text-center sm:px-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-clay-400 text-forest-900">
          <Check className="size-6" strokeWidth={2.6} aria-hidden />
        </span>
        <h1 className="mt-5 font-serif text-[28px] text-cream-50 sm:text-[34px]">
          Your tour is booked
        </h1>
        <p className="mx-auto mt-2.5 max-w-md text-[14.5px] leading-relaxed text-cream-100/70">
          A confirmation is on its way to {booking.email}. Reply to it if
          anything changes — we can move your slot right up to an hour before.
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-cream-100/25 px-4 py-1.5 text-[12.5px] tracking-[0.1em] text-cream-100/80">
          REFERENCE
          <span className="font-semibold text-cream-50">{booking.reference}</span>
        </p>
      </div>

      <div className="grid gap-8 p-6 sm:grid-cols-2 sm:p-10">
        <section>
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-clay-600">
            Visit details
          </h2>
          <ul className="mt-4 space-y-3.5 text-[14px]">
            <li className="flex gap-3">
              <CalendarDays
                className="mt-0.5 size-4.5 shrink-0 text-clay-500"
                strokeWidth={1.8}
                aria-hidden
              />
              <span className="text-ink-500">{booking.date}</span>
            </li>
            <li className="flex gap-3">
              <Clock
                className="mt-0.5 size-4.5 shrink-0 text-clay-500"
                strokeWidth={1.8}
                aria-hidden
              />
              <span className="text-ink-500">{booking.time}</span>
            </li>
            <li className="flex gap-3">
              <MapPin
                className="mt-0.5 size-4.5 shrink-0 text-clay-500"
                strokeWidth={1.8}
                aria-hidden
              />
              <span className="text-ink-500">
                {site.address.line1}
                <br />
                {site.address.line2}
              </span>
            </li>
          </ul>

          <dl className="mt-6 space-y-2.5 border-t border-cream-300 pt-5 text-[13.5px]">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-ink-400">Interested in</dt>
              <dd className="font-medium text-forest-700">{booking.interest}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-ink-400">Team size</dt>
              <dd className="font-medium text-forest-700">{booking.teamSize}</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-clay-600">
            Your details
          </h2>
          <ul className="mt-4 space-y-3.5 text-[14px]">
            <li className="text-ink-500">
              {booking.firstName} {booking.lastName}
            </li>
            <li className="flex gap-3">
              <Mail
                className="mt-0.5 size-4.5 shrink-0 text-clay-500"
                strokeWidth={1.8}
                aria-hidden
              />
              <span className="break-all text-ink-500">{booking.email}</span>
            </li>
            {booking.phone ? (
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 size-4.5 shrink-0 text-clay-500"
                  strokeWidth={1.8}
                  aria-hidden
                />
                <span className="text-ink-500">{booking.phone}</span>
              </li>
            ) : null}
          </ul>

          {booking.notes ? (
            <div className="mt-6 border-t border-cream-300 pt-5">
              <h3 className="text-[13px] font-medium text-forest-700">Your notes</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-500">
                {booking.notes}
              </p>
            </div>
          ) : null}
        </section>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-cream-300 bg-cream-100 px-6 py-6 sm:px-10">
        <Button href="/spaces" size="lg">
          Explore the Building
        </Button>
        <Button href="/pricing" variant="outline" size="lg" withArrow>
          Look at Pricing
        </Button>
      </div>
    </div>
  );
}
