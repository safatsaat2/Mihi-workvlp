import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/data/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group relative grid overflow-hidden rounded-[24px] border border-cream-300 bg-cream-50 transition-shadow duration-300 hover:shadow-[0_30px_70px_-40px_rgba(20,50,36,0.6)] lg:grid-cols-2">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-200 lg:aspect-auto lg:min-h-[300px]">
        <Image
          src={study.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-clay-600">
          {study.industry}
        </p>
        <h3 className="mt-3 font-serif text-[22px] leading-snug text-forest-700 sm:text-[26px]">
          <Link
            href={`/case-studies/${study.slug}`}
            className="after:absolute after:inset-0"
          >
            {study.headline}
          </Link>
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-ink-500">
          {study.summary}
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-4 border-t border-cream-300 pt-5">
          {study.results.slice(0, 2).map((result) => (
            <li key={result.label}>
              <span className="block font-serif text-[24px] leading-none text-forest-700">
                {result.value}
              </span>
              <span className="mt-1.5 block text-[12px] text-ink-400">
                {result.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-2.5 text-[13px] font-medium text-forest-700">
          <span>{study.company}</span>
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-full border border-cream-300 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-400 group-hover:text-forest-900"
          >
            <ArrowUpRight className="size-3.5" strokeWidth={2} />
          </span>
        </div>
      </div>
    </article>
  );
}
