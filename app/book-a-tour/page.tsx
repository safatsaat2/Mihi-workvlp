import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarCheck, Coffee, Clock, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { TourBookingForm } from "@/components/forms/TourBookingForm";
import { Stars } from "@/components/ui/Stars";
import { testimonials } from "@/lib/data/testimonials";

export const metadata: Metadata = {
  title: "Book a Tour",
  description:
    "See the Workvlp building before you commit. Tours run every weekday at 10:00 AM and 3:00 PM and take about twenty minutes.",
  alternates: { canonical: "/book-a-tour" },
};

const reassurances = [
  { icon: Clock, title: "Twenty minutes", description: "Long enough to see everything, short enough to fit in a lunch break." },
  { icon: Users, title: "No sales pitch", description: "A member of the community team, not a broker on commission." },
  { icon: Coffee, title: "Coffee included", description: "Made by an actual barista. Stay and work for the afternoon if you like." },
  { icon: CalendarCheck, title: "Free to cancel", description: "Change or cancel any time up to an hour before." },
];

export default function BookATourPage() {
  const quote = testimonials[0];

  return (
    <>
      <PageHero
        eyebrow="Visit Us"
        title="Book a tour of"
        accent="the building"
        description="Pick a slot below and we will have a coffee waiting. Weekdays at 10:00 AM and 3:00 PM."
        breadcrumbs={[{ label: "Book a Tour" }]}
      />

      <section className="pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-12">
            <Reveal>
              <Suspense
                fallback={
                  <div className="h-[520px] animate-pulse rounded-[24px] border border-cream-300 bg-cream-100" />
                }
              >
                <TourBookingForm />
              </Suspense>
            </Reveal>

            <aside className="space-y-5">
              <Reveal delay={80}>
                <ul className="space-y-4 rounded-[22px] border border-cream-300 bg-cream-100 p-6">
                  {reassurances.map((item) => (
                    <li key={item.title} className="flex gap-3.5">
                      <span
                        aria-hidden
                        className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-forest-700 text-cream-50"
                      >
                        <item.icon className="size-4" strokeWidth={1.8} />
                      </span>
                      <div>
                        <h2 className="font-serif text-[16px] text-forest-700">
                          {item.title}
                        </h2>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-ink-500">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={140}>
                <figure className="rounded-[22px] bg-forest-700 p-6">
                  <Stars rating={quote.rating} />
                  <blockquote className="mt-3 text-[14px] leading-relaxed text-cream-100/80">
                    “{quote.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-[13px] text-cream-100/60">
                    <span className="block font-serif text-[15px] text-cream-50">
                      {quote.name}
                    </span>
                    {quote.role}
                  </figcaption>
                </figure>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
