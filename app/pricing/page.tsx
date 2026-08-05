import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { addOns, pricingComparison } from "@/lib/data/pricing";
import { faqs } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Flex desks from $189, dedicated desks from $349 and private offices from $690 per desk. One monthly figure covering rent, internet, coffee and cleaning.",
  alternates: { canonical: "/pricing" },
};

const planNames = ["Flex Desk", "Dedicated Desk", "Private Office"];

export default function PricingPage() {
  const billingFaqs = faqs
    .filter((faq) => faq.category === "Billing" || faq.category === "Membership")
    .map(({ question, answer }) => ({ question, answer }));

  return (
    <>
      <PageHero
        eyebrow="Simple Pricing"
        title="One number,"
        accent="everything included"
        description="Rent, utilities, gigabit internet, coffee, cleaning and reception all sit inside the figure below. No service charges appearing three months in."
        breadcrumbs={[{ label: "Pricing" }]}
      />

      <section className="pb-16 lg:pb-24">
        <Container>
          <PricingPlans />
        </Container>
      </section>

      {/* Comparison table */}
      <section className="bg-cream-200 py-16 lg:py-24">
        <Container>
          <SectionHeading
            title="Compare the plans"
            description="The practical differences, side by side."
          />

          <Reveal>
            <div className="mt-12 hidden overflow-hidden rounded-[22px] border border-cream-300 bg-cream-50 lg:block">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Feature comparison across Workvlp membership plans
                </caption>
                <thead>
                  <tr className="border-b border-cream-300 bg-cream-100">
                    <th scope="col" className="px-6 py-4 text-[13px] font-semibold text-forest-700">
                      Feature
                    </th>
                    {planNames.map((name) => (
                      <th
                        key={name}
                        scope="col"
                        className="px-6 py-4 font-serif text-[16px] font-medium text-forest-700"
                      >
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pricingComparison.map((row) => (
                    <tr key={row.feature} className="border-b border-cream-300 last:border-0">
                      <th
                        scope="row"
                        className="px-6 py-4 text-[13.5px] font-medium text-forest-700"
                      >
                        {row.feature}
                      </th>
                      {row.values.map((value, index) => (
                        <td
                          key={`${row.feature}-${index}`}
                          className="px-6 py-4 text-[13.5px] text-ink-500"
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Mobile comparison */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
            {planNames.map((name, planIndex) => (
              <Reveal key={name} delay={planIndex * 70} className="h-full">
                <div className="h-full rounded-[20px] border border-cream-300 bg-cream-50 p-5">
                  <h3 className="font-serif text-[18px] text-forest-700">{name}</h3>
                  <ul className="mt-3 space-y-2.5">
                    {pricingComparison.map((row) => (
                      <li
                        key={`${name}-${row.feature}`}
                        className="flex items-baseline justify-between gap-4 border-b border-cream-200 pb-2 text-[13px] last:border-0"
                      >
                        <span className="text-ink-400">{row.feature}</span>
                        <span className="text-right font-medium text-forest-700">
                          {row.values[planIndex]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Add-ons + FAQ */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <Reveal>
                <h2 className="font-serif text-[26px] text-forest-700 sm:text-[30px]">
                  Optional extras
                </h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">
                  Add or remove any of these month to month from the member app.
                </p>
              </Reveal>
              <ul className="mt-7 space-y-0">
                {addOns.map((addOn, index) => (
                  <li key={addOn.name}>
                    <Reveal
                      delay={index * 50}
                      className="flex items-center justify-between gap-6 border-b border-cream-300 py-3.5 text-[14px]"
                    >
                      <span className="text-ink-500">{addOn.name}</span>
                      <span className="shrink-0 font-medium text-forest-700">
                        {addOn.price}
                      </span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Reveal>
                <h2 className="font-serif text-[26px] text-forest-700 sm:text-[30px]">
                  Billing questions
                </h2>
              </Reveal>
              <Accordion className="mt-4" items={billingFaqs} />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Try a day before you decide"
        description="Day passes are $39 and come off your first invoice if you join within a fortnight."
        primary={{ label: "Book a Day Pass", href: "/book-a-tour?plan=day-pass" }}
      />
    </>
  );
}
