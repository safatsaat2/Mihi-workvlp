"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { mainNav } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-cream-300/70 bg-cream-50/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-[74px] items-center justify-between gap-6 lg:h-[100px]">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-200",
                      isActive(item.href)
                        ? "text-clay-600"
                        : "text-forest-800/85 hover:text-clay-600",
                    )}
                    aria-haspopup={item.children ? "true" : undefined}
                  >
                    {item.label}
                    {item.children ? (
                      <ChevronDown
                        aria-hidden
                        className="size-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                        strokeWidth={2.2}
                      />
                    ) : null}
                  </Link>

                  {item.children ? (
                    <div className="invisible absolute left-1/2 top-full z-50 w-[320px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 p-2 shadow-[0_28px_60px_-30px_rgba(20,50,36,0.45)]">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-xl px-3.5 py-2.5 transition-colors duration-200 hover:bg-cream-200"
                            >
                              <span className="block text-[14px] font-medium text-forest-800">
                                {child.label}
                              </span>
                              {child.description ? (
                                <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-400">
                                  {child.description}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Button href="/book-a-tour" size="md" className="hidden sm:inline-flex">
              Get Started
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex size-11 items-center justify-center rounded-full border border-cream-300 bg-cream-50 text-forest-700 transition-colors duration-200 hover:border-forest-700/40 lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.8} />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
