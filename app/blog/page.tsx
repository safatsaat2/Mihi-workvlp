import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { BlogBrowser } from "@/components/blog/BlogBrowser";
import { posts } from "@/lib/data/posts";

export const metadata: Metadata = {
  title: "Blog & Resources",
  description:
    "Practical writing on hybrid work, workplace design, focus and building a community that compounds — from the team who run the building.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const sorted = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Ideas on work,"
        accent="focus and community"
        description="What we have learned running a building full of people who are all trying to concentrate at the same time."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="pb-16 lg:pb-24">
        <Container>
          <BlogBrowser posts={sorted} />
        </Container>
      </section>

      <CtaBand
        title="Prefer to see it in person?"
        description="Everything we write about is visible on a twenty-minute walk around the building."
      />
    </>
  );
}
