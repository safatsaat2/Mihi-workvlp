import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/lib/data/home";

export function StatsBand() {
  return (
    <section className="bg-forest-700 py-10 lg:py-12" aria-label="Workvlp by the numbers">
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-8">
          {stats.map((stat, index) => (
            <li key={stat.label}>
              <Reveal
                delay={index * 80}
                className="flex items-center gap-3.5 lg:justify-center"
              >
                <span
                  aria-hidden
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-cream-100/25 text-clay-300"
                >
                  <stat.icon className="size-5" strokeWidth={1.5} />
                </span>
                <div>
                  <span className="block font-serif text-[26px] leading-none text-cream-50 sm:text-[30px]">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-[12.5px] text-cream-100/60">
                    {stat.label}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
