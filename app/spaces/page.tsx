import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { amenities, floors } from "@/lib/data/spaces";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Spaces & Amenities",
  description:
    "A floor-by-floor look around the Workvlp building — the open studio, ten meeting rooms, twenty private suites, the house cafe and the rooftop terrace.",
  alternates: { canonical: "/spaces" },
};

export default function SpacesPage() {
  return (
    <>
      <PageHero
        eyebrow="The Building"
        title="Everything You Need,"
        accent="All in One Place"
        description="Four floors and a roof. Here is what sits on each of them, and the two hundred small things that make a long working day easier."
        breadcrumbs={[{ label: "Our Spaces" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book-a-tour" size="lg">
            Book a Tour
          </Button>
          <Button href="/gallery" variant="outline" size="lg" withArrow>
            See the Gallery
          </Button>
        </div>
      </PageHero>

      {/* Floors */}
      <section className="pb-16 lg:pb-24">
        <Container>
          <ul className="space-y-6 lg:space-y-8">
            {floors.map((floor, index) => (
              <li key={floor.level}>
                <Reveal delay={40}>
                  <article
                    className={cn(
                      "grid overflow-hidden rounded-[24px] border border-cream-300 bg-cream-50 lg:grid-cols-2",
                      index % 2 === 1 && "lg:[&>div:first-child]:order-2",
                    )}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-200 lg:aspect-auto lg:min-h-[340px]">
                      <Image
                        src={floor.image}
                        alt={`${floor.name} at Workvlp`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-forest-700 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream-50">
                        {floor.level}
                      </span>
                    </div>

                    <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
                      <h2 className="font-serif text-[24px] leading-snug text-forest-700 sm:text-[28px]">
                        {floor.name}
                      </h2>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">
                        {floor.description}
                      </p>
                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {floor.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2 text-[13.5px] text-ink-500"
                          >
                            <span
                              aria-hidden
                              className="size-1.5 shrink-0 rounded-full bg-clay-500"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Amenities grid */}
      <section className="bg-cream-200 py-16 lg:py-24">
        <Container>
          <SectionHeading
            title="The two hundred small things"
            description="Individually unremarkable. Together they are the reason people stay."
          />

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {amenities.map((amenity, index) => (
              <li key={amenity.title}>
                <Reveal
                  delay={(index % 4) * 70}
                  className="h-full rounded-[18px] border border-cream-300 bg-cream-50 p-5 transition-colors duration-300 hover:border-clay-300"
                >
                  <span
                    aria-hidden
                    className="flex size-10 items-center justify-center rounded-xl bg-forest-700 text-cream-50"
                  >
                    <amenity.icon className="size-[18px]" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-3.5 font-serif text-[16.5px] text-forest-700">
                    {amenity.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500">
                    {amenity.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title="The photographs only go so far"
        description="Come and hear how quiet the studio actually is at 2:00 PM on a Wednesday. Tours take twenty minutes."
      />
    </>
  );
}
