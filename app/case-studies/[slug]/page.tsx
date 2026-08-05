import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { caseStudies, getCaseStudy } from "@/lib/data/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) return { title: "Case study not found" };

  return {
    title: `${study.company} — ${study.headline}`,
    description: study.summary,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      title: `${study.company} at Workvlp`,
      description: study.summary,
      images: [{ url: study.image }],
    },
  };
}

const sections = [
  { key: "challenge", title: "The challenge" },
  { key: "approach", title: "What we did" },
  { key: "outcome", title: "Where they are now" },
] as const;

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) notFound();

  const others = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={study.industry}
        title={study.company}
        description={study.headline}
        breadcrumbs={[
          { label: "Case Studies", href: "/case-studies" },
          { label: study.company },
        ]}
      />

      <section className="pb-16 lg:pb-24">
        <Container>
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-cream-200 sm:aspect-[16/7]">
              <Image
                src={study.image}
                alt={`${study.company} working at Workvlp`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Results */}
          <Reveal delay={60}>
            <ul className="mt-8 grid gap-4 rounded-[22px] border border-cream-300 bg-cream-100 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
              {study.results.map((result) => (
                <li key={result.label}>
                  <span className="block font-serif text-[30px] leading-none text-forest-700 sm:text-[34px]">
                    {result.value}
                  </span>
                  <span className="mt-2 block text-[13px] leading-snug text-ink-500">
                    {result.label}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
            <div>
              {sections.map((section, index) => (
                <Reveal key={section.key} delay={index * 60}>
                  <section className="mb-10">
                    <h2 className="font-serif text-[24px] leading-snug text-forest-700 sm:text-[27px]">
                      {section.title}
                    </h2>
                    {study[section.key].map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="mt-3 text-[15.5px] leading-[1.8] text-ink-500"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </section>
                </Reveal>
              ))}

              <Reveal>
                <figure className="rounded-[22px] bg-forest-700 p-7 sm:p-9">
                  <blockquote className="font-serif text-[19px] leading-relaxed text-cream-50 sm:text-[22px]">
                    “{study.quote.text}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3.5">
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-forest-800">
                      <Image
                        src={study.quote.avatar}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </span>
                    <span className="text-[13px] text-cream-100/60">
                      <span className="block font-serif text-[15.5px] text-cream-50">
                        {study.quote.name}
                      </span>
                      {study.quote.role}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <div className="rounded-[22px] border border-cream-300 bg-cream-100 p-6">
                  <h2 className="font-serif text-[19px] text-forest-700">
                    At a glance
                  </h2>
                  <dl className="mt-4 space-y-3 text-[13.5px]">
                    {[
                      { term: "Company", value: study.company },
                      { term: "Industry", value: study.industry },
                      { term: "Team size", value: study.teamSize },
                      { term: "Membership", value: study.plan },
                      { term: "With us since", value: study.year },
                    ].map((row) => (
                      <div
                        key={row.term}
                        className="flex items-baseline justify-between gap-4 border-b border-cream-300 pb-3 last:border-0 last:pb-0"
                      >
                        <dt className="text-ink-400">{row.term}</dt>
                        <dd className="text-right font-medium text-forest-700">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6">
                    <Button href="/book-a-tour" className="w-full" size="lg">
                      Book a Tour
                    </Button>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-cream-200 py-16 lg:py-20">
        <Container>
          <h2 className="font-serif text-[26px] text-forest-700 sm:text-[30px]">
            More member stories
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map((item, index) => (
              <li key={item.slug}>
                <Reveal delay={index * 80} className="h-full">
                  <Link
                    href={`/case-studies/${item.slug}`}
                    className="group flex h-full flex-col rounded-[18px] border border-cream-300 bg-cream-50 p-6 transition-colors duration-300 hover:border-clay-300"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-clay-600">
                      {item.industry}
                    </span>
                    <h3 className="mt-2.5 font-serif text-[18px] leading-snug text-forest-700">
                      {item.company}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-500">
                      {item.summary}
                    </p>
                    <span className="mt-4 flex items-center gap-2 text-[13px] font-medium text-clay-600">
                      Read the story
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
