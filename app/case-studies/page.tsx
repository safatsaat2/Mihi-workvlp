import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { Button } from "@/components/ui/Button";
import { caseStudies } from "@/lib/data/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "How four teams — from a climate startup to a logistics operator — grew inside the Workvlp building without ever signing a conventional lease.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Member Stories"
        title="What happens when"
        accent="a team stops signing leases"
        description="Four members, four very different trajectories, and the arithmetic behind each of them."
        breadcrumbs={[{ label: "Case Studies" }]}
      >
        <Button href="/book-a-tour" size="lg">
          Book a Tour
        </Button>
      </PageHero>

      <section className="pb-16 lg:pb-24">
        <Container>
          <ul className="space-y-6 lg:space-y-8">
            {caseStudies.map((study) => (
              <li key={study.slug}>
                <Reveal delay={40}>
                  <CaseStudyCard study={study} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title="Your team could be the next one"
        description="Tell us where you are heading over the next eighteen months and we will map out how the building would keep up."
      />
    </>
  );
}
