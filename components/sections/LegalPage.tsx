import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";

export type LegalSection = {
  id?: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export function LegalPage({
  title,
  accent,
  description,
  updated,
  sections,
  children,
}: {
  title: string;
  accent?: string;
  description: string;
  updated: string;
  sections: LegalSection[];
  children?: ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        accent={accent}
        description={description}
        breadcrumbs={[{ label: accent ? `${title} ${accent}` : title }]}
      />

      <section className="pb-16 lg:pb-24">
        <Container size="narrow" className="lg:max-w-3xl">
          <Reveal>
            <p className="rounded-full border border-cream-300 bg-cream-100 px-4 py-2 text-[12.5px] text-ink-400">
              Last updated {updated}
            </p>
          </Reveal>

          <div className="mt-10 space-y-10">
            {sections.map((section, index) => (
              <Reveal key={section.heading} delay={index * 40}>
                <section id={section.id} className="scroll-mt-28">
                  <h2 className="font-serif text-[22px] leading-snug text-forest-700 sm:text-[25px]">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="mt-3 text-[15px] leading-[1.8] text-ink-500"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list ? (
                    <ul className="mt-4 space-y-2.5">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[15px] leading-relaxed text-ink-500"
                        >
                          <span
                            aria-hidden
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-clay-500"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>

          {children}
        </Container>
      </section>
    </>
  );
}
