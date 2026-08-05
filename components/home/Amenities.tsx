import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { amenityCards } from "@/lib/data/home";

export function Amenities() {
  const [privateOffice, meetingRoom] = amenityCards;

  return (
    <section className="bg-cream-200 py-16 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-14">
          {/* Copy */}
          <div>
            <Reveal>
              <h2 className="font-serif text-[30px] leading-[1.15] sm:text-[36px] lg:text-[40px]">
                Everything You Need,
                <span className="block text-clay-500">All in One Place</span>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-5 max-w-[28rem] text-[14.5px] leading-relaxed text-ink-500">
                Stay connected with reliable Wi-Fi across the workspace. Work on
                your own schedule with round-the-clock availability.
                Professional spaces for client meetings and presentations.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-7">
                <Button href="/spaces" size="lg">
                  View All Amenities
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Cards */}
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            <Reveal>
              <AmenityCard {...privateOffice} />
            </Reveal>

            <Reveal delay={90}>
              <Link
                href="/gallery"
                className="group flex h-full flex-col items-center justify-center gap-1 rounded-[18px] bg-forest-700 px-5 py-9 text-center transition-colors duration-300 hover:bg-forest-800"
              >
                <span className="font-serif text-[38px] leading-none text-cream-50 sm:text-[42px]">
                  +145
                </span>
                <span className="font-serif text-[17px] text-cream-50">
                  Objects
                </span>
                <span className="mt-1.5 max-w-[13rem] text-[12.5px] leading-relaxed text-cream-100/60">
                  Designed for comfort and productivity.
                </span>
                <span
                  aria-hidden
                  className="mt-5 flex size-10 items-center justify-center rounded-full bg-clay-400 text-forest-900 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <ArrowRight className="size-4.5" strokeWidth={2} />
                </span>
              </Link>
            </Reveal>

            <Reveal delay={180}>
              <AmenityCard {...meetingRoom} />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function AmenityCard({
  title,
  description,
  image,
  href,
}: {
  title: string;
  description: string;
  image: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-cream-300 bg-cream-50 transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(20,50,36,0.5)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-200 sm:aspect-[4/3.2]">
        <Image
          src={image}
          alt={`${title} at Workvlp`}
          fill
          sizes="(max-width: 640px) 100vw, 22vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-center px-4 py-4">
        <h3 className="font-serif text-[15.5px] text-forest-700">{title}</h3>
        <p className="mt-1 text-[12px] leading-relaxed text-ink-400">
          {description}
        </p>
      </div>
    </Link>
  );
}
