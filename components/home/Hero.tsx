import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HighlightStrip } from "@/components/home/HighlightStrip";
import { QuoteForm } from "@/components/home/QuoteForm";
import { images } from "@/lib/images";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-8 lg:pb-20 lg:pt-8">
      {/* Soft arc that sits behind the hero photograph */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[16%] -top-[52%] hidden aspect-square w-[68%] rounded-full bg-cream-200/60 lg:block"
      />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1fr)] lg:gap-14">
          {/* Copy */}
          <div className="relative z-20">
            <Reveal>
              <h1 className="font-serif text-[54px] leading-[1.02] tracking-[-0.02em] text-forest-700 sm:text-[76px] lg:text-[88px] xl:text-[112px]">
                Coworking
                <span className="mt-1 block text-clay-500">Space</span>
              </h1>
            </Reveal>

            <Reveal delay={90}>
              <p className="mt-6 max-w-[27rem] text-[14.5px] leading-relaxed text-ink-500 lg:mt-8">
                Flexible coworking, private offices, and meeting rooms designed
                to boost your productivity and creativity.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-12">
                <Button href="/book-a-tour" size="lg">
                  Get a Free Quote
                </Button>
                <Button href="/spaces" variant="outline" size="lg" withArrow>
                  Explore Space
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Photograph + enquiry card */}
          <div className="relative">
            {/* Dotted decoration tucked between the copy and the photograph */}
            <div
              aria-hidden
              className="dot-grid pointer-events-none absolute -left-[72px] top-[50%] hidden h-[138px] w-[62px] text-clay-400/70 xl:block"
            />

            <Reveal className="relative">
              <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[26px] bg-cream-200 shadow-[0_40px_80px_-50px_rgba(20,50,36,0.7)] sm:aspect-[16/11] lg:aspect-[4/5]">
                <Image
                  src={images.hero}
                  alt="Sunlit Workvlp coworking lounge with lounge seating, pendant lights and floor-to-ceiling windows"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <span
                aria-hidden
                className="absolute -right-2.5 -top-2 size-14 rounded-full bg-forest-700 sm:size-16 lg:-right-3 lg:-top-1.5 lg:size-20"
              />
            </Reveal>

            <Reveal
              delay={140}
              className="mt-5 sm:mx-auto sm:max-w-[380px] lg:absolute lg:bottom-2 lg:right-[10%] lg:z-20 lg:mt-0 lg:w-[56%] lg:max-w-none"
            >
              <QuoteForm />
            </Reveal>
          </div>
        </div>

        {/* Feature strip — overlaps the bottom-left corner of the photograph */}
        <Reveal
          delay={120}
          className="relative z-30 mt-10 lg:-mt-20 lg:w-[61%]"
        >
          <HighlightStrip />
        </Reveal>
      </Container>
    </section>
  );
}
