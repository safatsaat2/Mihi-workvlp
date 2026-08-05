import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { getService, services } from "@/lib/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — Workvlp`,
      description: service.short,
      images: [{ url: service.image }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const others = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.capacity}
        title={service.title}
        description={service.short}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/book-a-tour" size="lg">
            Book a Tour
          </Button>
          <p className="text-[13px] text-ink-400">
            From{" "}
            <span className="font-serif text-[20px] text-forest-700">
              {service.priceFrom}
            </span>{" "}
            {service.priceUnit}
          </p>
        </div>
      </PageHero>

      <section className="pb-16 lg:pb-24">
        <Container>
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-cream-200 sm:aspect-[16/7]">
              <Image
                src={service.image}
                alt={`${service.title} at Workvlp`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
            <div>
              <Reveal>
                <p className="font-serif text-[22px] leading-[1.5] text-forest-700 sm:text-[25px]">
                  {service.summary}
                </p>
              </Reveal>

              <div className="mt-10 space-y-8">
                {service.includes.map((item, index) => (
                  <Reveal key={item.title} delay={index * 70}>
                    <div className="border-l-2 border-clay-300 pl-5">
                      <h2 className="font-serif text-[19px] leading-snug text-forest-700">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={80}>
                <h2 className="mt-14 font-serif text-[24px] text-forest-700">
                  Common questions
                </h2>
                <Accordion className="mt-2" items={service.faqs} />
                <p className="mt-4 text-[13.5px] text-ink-400">
                  More answers on the{" "}
                  <Link href="/faq" className="text-clay-600 underline-offset-4 hover:underline">
                    FAQ page
                  </Link>
                  .
                </p>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <div className="rounded-[22px] border border-cream-300 bg-cream-100 p-6">
                  <h2 className="font-serif text-[19px] text-forest-700">
                    What&apos;s included
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-500">
                        <span
                          aria-hidden
                          className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-forest-700 text-cream-50"
                        >
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 space-y-3 border-t border-cream-300 pt-5 text-[13.5px]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-ink-400">Capacity</dt>
                      <dd className="font-medium text-forest-700">{service.capacity}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-ink-400">Starting at</dt>
                      <dd className="font-medium text-forest-700">
                        {service.priceFrom} {service.priceUnit}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 space-y-2.5">
                    <Button href="/book-a-tour" className="w-full" size="lg">
                      Book a Tour
                    </Button>
                    <Button href="/contact" variant="outline" className="w-full" size="lg">
                      Ask a Question
                    </Button>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>

      {/* Other services */}
      <section className="bg-cream-200 py-16 lg:py-20">
        <Container>
          <h2 className="font-serif text-[26px] text-forest-700 sm:text-[30px]">
            Other ways to work here
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map((item, index) => (
              <li key={item.slug}>
                <Reveal delay={index * 80} className="h-full">
                  <Link
                    href={`/services/${item.slug}`}
                    className="group flex h-full flex-col rounded-[18px] border border-cream-300 bg-cream-50 p-6 transition-colors duration-300 hover:border-clay-300"
                  >
                    <span
                      aria-hidden
                      className="flex size-10 items-center justify-center rounded-xl bg-forest-700 text-cream-50"
                    >
                      <item.icon className="size-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-4 font-serif text-[18px] text-forest-700">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-500">
                      {item.short}
                    </p>
                    <span className="mt-4 flex items-center gap-2 text-[13px] font-medium text-clay-600">
                      Learn more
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
