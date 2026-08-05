import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { HighlightStrip } from "@/components/home/HighlightStrip";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Coworking desks, private offices, meeting rooms, virtual office and event space — five ways to work at Workvlp, all on one monthly invoice.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Five ways to work"
        accent="under one roof"
        description="Whether you need a desk for Tuesdays or a floor for thirty people, every option comes furnished, serviced and billed as a single predictable number."
        breadcrumbs={[{ label: "Services" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/pricing" size="lg">
            Compare Pricing
          </Button>
          <Button href="/book-a-tour" variant="outline" size="lg" withArrow>
            Book a Tour
          </Button>
        </div>
      </PageHero>

      <section className="pb-16 lg:pb-24">
        <Container>
          <Reveal>
            <HighlightStrip />
          </Reveal>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {services.map((service, index) => (
              <li key={service.slug}>
                <Reveal delay={(index % 3) * 90} className="h-full">
                  <ServiceCard service={service} />
                </Reveal>
              </li>
            ))}

            <li>
              <Reveal delay={180} className="h-full">
                <div className="flex h-full flex-col justify-center rounded-[22px] border border-dashed border-cream-400 bg-cream-100 p-8">
                  <h3 className="font-serif text-[20px] leading-snug text-forest-700">
                    Something else in mind?
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
                    Film shoots, board offsites, a residency for a visiting
                    team — we have hosted all of them. Tell us what you need and
                    we will work out whether the building can do it.
                  </p>
                  <div className="mt-6">
                    <Button href="/contact" variant="outline" withArrow>
                      Start a Conversation
                    </Button>
                  </div>
                </div>
              </Reveal>
            </li>
          </ul>
        </Container>
      </section>

      <CtaBand
        title="Not sure which one fits?"
        description="Twenty minutes in the building usually settles it. We will show you all five options and tell you honestly which suits the way you work."
      />
    </>
  );
}
