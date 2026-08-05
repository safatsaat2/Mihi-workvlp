import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({
  title = "Come and see the space for yourself",
  description = "Tours run every weekday at 10:00 AM and 3:00 PM and take about twenty minutes. There will be a coffee waiting.",
  primary = { label: "Book a Tour", href: "/book-a-tour" },
  secondary = { label: "Talk to Us", href: "/contact" },
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="pb-4 pt-16 lg:pb-6 lg:pt-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-forest-700 px-6 py-12 text-center sm:rounded-[32px] sm:px-10 lg:px-16 lg:py-16">
            <div
              aria-hidden
              className="dot-grid pointer-events-none absolute left-8 top-8 hidden h-[70px] w-[110px] text-cream-100/25 lg:block"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -right-16 size-56 rounded-full bg-cream-50/[0.04]"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-serif text-[28px] leading-tight text-cream-50 sm:text-[36px] lg:text-[40px]">
                {title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-relaxed text-cream-100/65">
                {description}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href={primary.href} variant="accent" size="lg">
                  {primary.label}
                </Button>
                <Button
                  href={secondary.href}
                  size="lg"
                  className="border border-cream-100/25 bg-transparent text-cream-50 hover:bg-cream-50/10 hover:shadow-none"
                >
                  {secondary.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
