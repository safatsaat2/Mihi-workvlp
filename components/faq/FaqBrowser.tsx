"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { faqs } from "@/lib/data/faqs";
import { cn } from "@/lib/utils";

const categories = ["All", "Membership", "Spaces", "Billing", "Visiting"] as const;

export function FaqBrowser() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesCategory = category === "All" || faq.category === category;
      const matchesQuery =
        needle.length === 0 ||
        faq.question.toLowerCase().includes(needle) ||
        faq.answer.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Question categories"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              onClick={() => setCategory(item)}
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
          <label htmlFor="faq-search" className="sr-only">
            Search questions
          </label>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-400"
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions"
            className="w-full rounded-full border border-cream-300 bg-cream-50 py-2.5 pl-11 pr-4 text-[13.5px] text-forest-800 outline-none transition-colors placeholder:text-ink-400 focus:border-forest-600"
          />
        </div>
      </div>

      <div className="mt-8" aria-live="polite">
        {results.length > 0 ? (
          <Accordion
            key={`${category}-${query}`}
            items={results.map(({ question, answer }) => ({ question, answer }))}
            defaultOpen={0}
          />
        ) : (
          <div className="rounded-[20px] border border-dashed border-cream-400 bg-cream-100 p-10 text-center">
            <p className="font-serif text-[19px] text-forest-700">
              No questions match “{query}”
            </p>
            <p className="mt-2 text-[14px] text-ink-500">
              Try a different word, or email us and we will answer it properly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
