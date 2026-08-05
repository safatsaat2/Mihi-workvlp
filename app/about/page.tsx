import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { StatsBand } from "@/components/home/StatsBand";
import { milestones, team, values } from "@/lib/data/team";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Workvlp is a 150-member coworking building in San Francisco built around hospitality, considered design and a community that actually knows each other.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${site.name}`,
    description:
      "A 150-member coworking building built around hospitality, considered design and a real community.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="A building designed"
        accent="around the people in it"
        description="Workvlp began in 2016 with one floor, forty desks and a conviction that an office should feel like somewhere you actually want to spend your Tuesday."
        breadcrumbs={[{ label: "About" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book-a-tour" size="lg">
            Book a Tour
          </Button>
          <Button href="/spaces" variant="outline" size="lg" withArrow>
            Explore Spaces
          </Button>
        </div>
      </PageHero>

      {/* Intro image + copy */}
      <section className="pb-16 lg:pb-24">
        <Container>
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-cream-200 sm:aspect-[16/7]">
              <Image
                src={images.buildingExterior}
                alt="The Workvlp building on Fillmore Street seen from the sidewalk"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <Reveal>
              <h2 className="font-serif text-[28px] leading-[1.18] sm:text-[34px]">
                We rent desks. What people actually stay for is everything
                around them.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="space-y-4 text-[15px] leading-relaxed text-ink-500">
                <p>
                  Anyone can put chairs in a room. The difference between a
                  workspace people tolerate and one they recommend comes down to
                  a hundred small operational decisions — how quickly the front
                  desk notices your parcel arrived, whether the meeting room AV
                  was checked this morning, how the light falls on your desk at
                  four in the afternoon.
                </p>
                <p>
                  We have spent a decade getting those details right. Four
                  floors, ten meeting rooms, a rooftop terrace and a community
                  of more than a hundred and fifty people who, for the most
                  part, know each other by name.
                </p>
                <p>
                  Our members range from solo consultants on a flexible desk to
                  thirty-person teams with their own floor. What they share is a
                  preference for working somewhere considered.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <StatsBand />

      {/* Values */}
      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            title="What we hold ourselves to"
            description="Four principles that decide most of the arguments we have about how the building should run."
          />

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {values.map((value, index) => (
              <li key={value.title}>
                <Reveal
                  delay={index * 80}
                  className="h-full rounded-[20px] border border-cream-300 bg-cream-100 p-6 transition-colors duration-300 hover:border-clay-300"
                >
                  <span
                    aria-hidden
                    className="flex size-9 items-center justify-center rounded-lg bg-forest-700 font-serif text-[14px] text-cream-50"
                  >
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-[18px] leading-snug text-forest-700">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500">
                    {value.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Timeline */}
      <section className="bg-cream-200 py-16 lg:py-24">
        <Container>
          <SectionHeading
            align="left"
            title="Ten years, four floors"
            description="How the building grew from a single studio into the community it is now."
          />

          <ol className="mt-12 space-y-0 lg:mt-14">
            {milestones.map((milestone, index) => (
              <li key={milestone.year}>
                <Reveal
                  delay={index * 70}
                  className="grid gap-2 border-t border-cream-300 py-6 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[140px_240px_minmax(0,1fr)]"
                >
                  <span className="font-serif text-[22px] leading-none text-clay-500">
                    {milestone.year}
                  </span>
                  <h3 className="font-serif text-[17px] leading-snug text-forest-700">
                    {milestone.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-ink-500">
                    {milestone.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24" id="careers">
        <Container>
          <SectionHeading
            title="The people at the front desk"
            description="A small team runs the building. You will get to know all of them within a fortnight."
          />

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {team.map((member, index) => (
              <li key={member.name}>
                <Reveal delay={index * 80} className="h-full">
                  <div className="group h-full overflow-hidden rounded-[20px] border border-cream-300 bg-cream-50">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream-200">
                      <Image
                        src={member.image}
                        alt={`${member.name}, ${member.role}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-[17px] text-forest-700">
                        {member.name}
                      </h3>
                      <p className="text-[12.5px] text-clay-600">{member.role}</p>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-500">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={120}>
            <div className="mt-12 rounded-[22px] border border-dashed border-cream-400 bg-cream-100 p-8 text-center">
              <h3 className="font-serif text-[22px] text-forest-700">
                Fancy working here?
              </h3>
              <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-ink-500">
                We hire slowly and rarely, but we always read a good email. Tell
                us what you would change about the building.
              </p>
              <div className="mt-6 flex justify-center">
                <Button href={`mailto:${site.email}`} variant="outline" size="lg" withArrow>
                  Send an Introduction
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
