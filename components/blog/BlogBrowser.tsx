"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PostCard } from "@/components/cards/PostCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { postCategories, type Post } from "@/lib/data/posts";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 3;

export function BlogBrowser({ posts }: { posts: Post[] }) {
  const [category, setCategory] = useState<(typeof postCategories)[number]>("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        needle.length === 0 ||
        post.title.toLowerCase().includes(needle) ||
        post.excerpt.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [posts, category, query]);

  const shown = results.slice(0, visible);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Article categories"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0"
        >
          {postCategories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              onClick={() => {
                setCategory(item);
                setVisible(PAGE_SIZE);
              }}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                category === item
                  ? "border-forest-700 bg-forest-700 text-cream-50"
                  : "border-cream-300 bg-cream-50 text-forest-700 hover:border-clay-400",
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="relative lg:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-400"
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="Search articles"
            className="w-full rounded-full border border-cream-300 bg-cream-50 py-2.5 pl-11 pr-4 text-[13.5px] text-forest-800 outline-none transition-colors placeholder:text-ink-400 focus:border-forest-600"
          />
        </div>
      </div>

      <p className="mt-6 text-[13px] text-ink-400" aria-live="polite">
        Showing {shown.length} of {results.length}{" "}
        {results.length === 1 ? "article" : "articles"}
      </p>

      {results.length > 0 ? (
        <>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((post, index) => (
              <li key={post.slug}>
                <Reveal delay={(index % 3) * 80} className="h-full">
                  <PostCard post={post} priority={index === 0} />
                </Reveal>
              </li>
            ))}
          </ul>

          {visible < results.length ? (
            <div className="mt-10 flex justify-center">
              <Button
                variant="outline"
                size="lg"
                withArrow
                onClick={() => setVisible((current) => current + PAGE_SIZE)}
              >
                Load More Articles
              </Button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="mt-8 rounded-[20px] border border-dashed border-cream-400 bg-cream-100 p-10 text-center">
          <p className="font-serif text-[19px] text-forest-700">
            Nothing matches “{query}”
          </p>
          <p className="mt-2 text-[14px] text-ink-500">
            Try a broader search, or browse all articles.
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Clear Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
