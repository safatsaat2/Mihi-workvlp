import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/lib/data/home";
import { images } from "@/lib/images";

export function Benefits() {
  return (
    <section className="py-16 lg:py-24" id="benefits">
      <Container>
        <SectionHeading
          title="Benefits That Go Beyond a Desk"
          description="At our coworking space, you're not just renting a desk—you're gaining access to resources, people, and opportunities."
        />

        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-cream-200">
              <Image
                src={images.benefits}
                alt="Four Workvlp members collaborating around a timber table with laptops open"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <ul className="space-y-7 lg:space-y-8">
            {benefits.map((benefit, index) => (
              <li key={benefit.title}>
                <Reveal delay={index * 90}>
                  <div className="flex gap-4 sm:gap-5">
                    <span
                      aria-hidden
                      className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-forest-700 text-cream-50"
                    >
                      <benefit.icon className="size-5" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="font-serif text-[18px] leading-snug text-forest-700 sm:text-[19px]">
                        {benefit.title}
                      </h3>
                      <p className="mt-1.5 max-w-[30rem] text-[14px] leading-relaxed text-ink-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
