import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqBrowser } from "@/components/faq/FaqBrowser";
import { faqs } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Membership terms, building access, meeting room booking, billing and day passes — everything people ask before joining Workvlp.",
  alternates: { canonical: "/faq" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <PageHero
        eyebrow="Answers"
        title="Everything about"
        accent="membership, answered"
        description="If something is missing, the front desk answers email faster than most people expect."
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="pb-16 lg:pb-24">
        <Container size="narrow" className="lg:max-w-4xl">
          <FaqBrowser />
        </Container>
      </section>

      <CtaBand
        title="Still deciding?"
        description="Ask us anything, or come and see the building for yourself on a twenty-minute tour."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Book a Tour", href: "/book-a-tour" }}
      />
    </>
  );
}
