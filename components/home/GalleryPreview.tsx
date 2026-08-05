import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { galleryItems } from "@/lib/data/home";

export function GalleryPreview() {
  const featured = galleryItems.slice(0, 3);

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          title="See How Our Space Transforms Work"
          description="A quick look around the building — from the quiet library to the rooftop terrace where most good ideas seem to start."
        />

        <div className="mt-11 grid gap-4 sm:grid-cols-3 sm:gap-5 lg:mt-14">
          {featured.map((item, index) => (
            <Reveal key={item.caption} delay={index * 100}>
              <Link
                href="/gallery"
                className="group relative block aspect-[4/3.2] w-full overflow-hidden rounded-[18px] bg-cream-200"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 31vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/75 to-transparent p-4 pt-10 text-[13px] font-medium text-cream-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.caption}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="mt-9 flex justify-center">
            <Button href="/gallery" variant="outline" size="lg" withArrow>
              View Full Gallery
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
