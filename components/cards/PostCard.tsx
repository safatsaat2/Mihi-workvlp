import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/data/posts";
import { formatDate } from "@/lib/utils";

export function PostCard({ post, priority }: { post: Post; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-cream-300 bg-cream-50 transition-shadow duration-300 hover:shadow-[0_28px_60px_-38px_rgba(20,50,36,0.55)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-200">
        <Image
          src={post.image}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-clay-600 backdrop-blur">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[12.5px] text-ink-400">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden> · </span>
          {post.readingTime}
        </p>
        <h3 className="mt-2 font-serif text-[19px] leading-snug text-forest-700">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-ink-500">
          {post.excerpt}
        </p>
        <span className="mt-5 text-[13px] font-medium text-clay-600 transition-colors group-hover:text-forest-700">
          Read article →
        </span>
      </div>
    </article>
  );
}
