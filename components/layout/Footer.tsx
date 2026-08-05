import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { SocialName } from "@/components/ui/SocialIcon";
import { Logo } from "@/components/layout/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { footerNav } from "@/lib/data/navigation";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-cream-50 pb-6 pt-16 sm:pb-8 lg:pt-24">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-forest-950 px-6 py-10 sm:rounded-[36px] sm:px-10 sm:py-12 lg:px-14">
          {/* Newsletter */}
          <div className="flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            <div className="max-w-md">
              <h2 className="font-serif text-[26px] leading-tight text-cream-50 sm:text-[30px]">
                Keep up with the latest
              </h2>
              <p className="mt-2 text-[14.5px] text-cream-100/65">
                Space openings, member stories and the occasional invitation to
                something good.
              </p>
            </div>
            <div className="w-full lg:max-w-[440px]">
              <NewsletterForm />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-8">
            <div className="max-w-xs">
              <Logo tone="light" />
              <p className="mt-4 text-[14px] leading-relaxed text-cream-100/60">
                {site.description}
              </p>
              <p className="mt-4 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-cream-100/60">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-clay-400"
                  strokeWidth={1.8}
                  aria-hidden
                />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </p>
              <ul className="mt-6 flex items-center gap-2.5">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="flex size-9 items-center justify-center rounded-full border border-white/12 text-cream-100/70 transition-all duration-300 hover:border-clay-400 hover:bg-clay-400 hover:text-forest-900"
                    >
                      <SocialIcon name={social.label as SocialName} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {footerNav.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-cream-50">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-[14px] text-cream-100/60 transition-colors duration-200 hover:text-clay-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col-reverse items-center gap-4 border-t border-white/10 pt-7 text-[13px] text-cream-100/50 sm:flex-row sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link href="/privacy" className="transition-colors hover:text-clay-400">
                Privacy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-clay-400">
                Terms
              </Link>
              <Link href="/faq" className="transition-colors hover:text-clay-400">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
