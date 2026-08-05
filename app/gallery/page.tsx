import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryItems } from "@/lib/data/home";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photography from across the Workvlp building — the open studio, meeting rooms, house cafe, call booths and rooftop terrace.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Photography"
        title="See how our space"
        accent="transforms work"
        description="Taken on ordinary weekdays rather than an empty Sunday, so what you see is roughly what you get."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="pb-16 lg:pb-24">
        <Container>
          <GalleryGrid items={galleryItems} />
        </Container>
      </section>

      <CtaBand
        title="Photographs flatter every office"
        description="Come and stand in it instead. Tours run at 10:00 AM and 3:00 PM every weekday."
      />
    </>
  );
}
