import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostCard } from "@/components/cards/PostCard";
import { getPost, posts } from "@/lib/data/posts";
import { formatDate } from "@/lib/utils";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author.name],
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const related = posts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .concat(posts.filter((item) => item.slug !== post.slug))
    .filter((item, index, array) => array.findIndex((p) => p.slug === item.slug) === index)
    .slice(0, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: post.image,
    author: { "@type": "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <PageHero
        eyebrow={post.category}
        title={post.title}
        titleSize="md"
        description={post.excerpt}
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
      >
        <div className="flex flex-wrap items-center gap-3.5 text-[13px] text-ink-400">
          <span className="relative size-9 overflow-hidden rounded-full bg-cream-200">
            <Image
              src={post.author.avatar}
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          </span>
          <span>
            <span className="block font-medium text-forest-700">
              {post.author.name}
            </span>
            {post.author.role}
          </span>
          <span aria-hidden className="h-4 w-px bg-cream-300" />
          <span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden> · </span>
            {post.readingTime}
          </span>
        </div>
      </PageHero>

      <article className="pb-16 lg:pb-24">
        <Container>
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-cream-200 sm:aspect-[16/7]">
              <Image
                src={post.image}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="mx-auto mt-12 max-w-[46rem]">
            {post.body.map((block, index) => (
              <Reveal key={index} delay={30}>
                <section className="mb-8">
                  {block.heading ? (
                    <h2 className="mb-3 font-serif text-[24px] leading-snug text-forest-700 sm:text-[27px]">
                      {block.heading}
                    </h2>
                  ) : null}
                  {block.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="mb-4 text-[16px] leading-[1.8] text-ink-500 last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              </Reveal>
            ))}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-cream-300 pt-7">
              <div className="flex items-center gap-3.5">
                <span className="relative size-11 overflow-hidden rounded-full bg-cream-200">
                  <Image
                    src={post.author.avatar}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </span>
                <span className="text-[13.5px]">
                  <span className="block font-serif text-[16px] text-forest-700">
                    {post.author.name}
                  </span>
                  <span className="text-ink-400">{post.author.role}</span>
                </span>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-cream-300 px-5 py-2.5 text-[13.5px] font-medium text-forest-700 transition-colors hover:border-forest-700"
              >
                <ArrowLeft className="size-4" strokeWidth={2} aria-hidden />
                All articles
              </Link>
            </div>
          </div>
        </Container>
      </article>

      <section className="bg-cream-200 py-16 lg:py-20">
        <Container>
          <h2 className="font-serif text-[26px] text-forest-700 sm:text-[30px]">
            Keep reading
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <li key={item.slug}>
                <Reveal delay={index * 80} className="h-full">
                  <PostCard post={item} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
