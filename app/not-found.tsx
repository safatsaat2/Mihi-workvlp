import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Ornament } from "@/components/ui/Ornament";

const suggestions = [
  { label: "Our Spaces", href: "/spaces" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] -top-[40%] hidden aspect-square w-[55%] rounded-full bg-cream-200/70 lg:block"
      />

      <Container className="relative">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-serif text-[84px] leading-none text-clay-500 sm:text-[110px]">
            404
          </p>
          <h1 className="mt-2 font-serif text-[30px] leading-tight sm:text-[38px]">
            This door does not open
          </h1>
          <Ornament className="mx-auto mt-4" />
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink-500">
            The page you were looking for has moved, been renamed, or never
            existed. The front desk apologises either way.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/" size="lg">
              Back to Home
            </Button>
            <Button href="/contact" variant="outline" size="lg" withArrow>
              Ask the Front Desk
            </Button>
          </div>

          <div className="mt-12 border-t border-cream-300 pt-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-clay-600">
              Popular pages
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
              {suggestions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded-full border border-cream-300 bg-cream-50 px-4 py-2 text-[13px] font-medium text-forest-700 transition-colors duration-300 hover:border-clay-400 hover:text-clay-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
