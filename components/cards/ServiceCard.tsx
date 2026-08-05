import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-cream-300 bg-cream-50 transition-shadow duration-300 hover:shadow-[0_28px_60px_-38px_rgba(20,50,36,0.6)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-200">
        <Image
          src={service.image}
          alt={`${service.title} at Workvlp`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-xl bg-cream-50/95 text-forest-700 backdrop-blur">
          <service.icon className="size-5" strokeWidth={1.7} aria-hidden />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-[20px] leading-snug text-forest-700">
          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0">
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-500">
          {service.short}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-cream-300 pt-4">
          <p className="text-[13px] text-ink-400">
            From{" "}
            <span className="font-serif text-[18px] text-forest-700">
              {service.priceFrom}
            </span>{" "}
            {service.priceUnit}
          </p>
          <span
            aria-hidden
            className="flex size-9 items-center justify-center rounded-full border border-cream-300 text-forest-700 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-400 group-hover:text-forest-900"
          >
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </span>
        </div>
      </div>
    </article>
  );
}
