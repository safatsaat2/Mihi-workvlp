import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the Workvlp community team about membership, private offices, meeting rooms or event hire. We reply within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Talk to the"
        accent="community team"
        description="Whether you need one desk on Tuesdays or a floor for thirty people, tell us what you are trying to do and we will tell you honestly whether we can help."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-14">
            <Reveal>
              <ContactForm />
            </Reveal>

            <div className="space-y-5">
              <Reveal delay={70}>
                <div className="rounded-[22px] border border-cream-300 bg-cream-100 p-6">
                  <h2 className="font-serif text-[20px] text-forest-700">
                    Come and find us
                  </h2>
                  <ul className="mt-5 space-y-4 text-[14px] leading-relaxed">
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
                    <li className="flex gap-3">
                      <Phone
                        className="mt-0.5 size-4.5 shrink-0 text-clay-500"
                        strokeWidth={1.8}
                        aria-hidden
                      />
                      <a
                        href={site.phoneHref}
                        className="text-ink-500 transition-colors hover:text-clay-600"
                      >
                        {site.phone}
                      </a>
                    </li>
                    <li className="flex gap-3">
                      <Mail
                        className="mt-0.5 size-4.5 shrink-0 text-clay-500"
                        strokeWidth={1.8}
                        aria-hidden
                      />
                      <a
                        href={`mailto:${site.email}`}
                        className="text-ink-500 transition-colors hover:text-clay-600"
                      >
                        {site.email}
                      </a>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={130}>
                <div className="rounded-[22px] border border-cream-300 bg-cream-100 p-6">
                  <h2 className="flex items-center gap-2.5 font-serif text-[20px] text-forest-700">
                    <Clock className="size-5 text-clay-500" strokeWidth={1.8} aria-hidden />
                    Opening hours
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-[13.5px]">
                    {site.hours.map((entry) => (
                      <li
                        key={entry.days}
                        className="flex items-baseline justify-between gap-4 border-b border-cream-300 pb-2.5 last:border-0 last:pb-0"
                      >
                        <span className="text-ink-400">{entry.days}</span>
                        <span className="text-right font-medium text-forest-700">
                          {entry.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={190}>
                <div className="overflow-hidden rounded-[22px] border border-cream-300">
                  <iframe
                    title="Map showing the Workvlp building on Fillmore Street, San Francisco"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4425%2C37.7665%2C-122.4265%2C37.7765&layer=mapnik"
                    loading="lazy"
                    className="h-[260px] w-full border-0 grayscale-[35%]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
