"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { mainNav } from "@/lib/data/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] lg:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Close menu"
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-forest-950/45 backdrop-blur-[2px] transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal={open}
        aria-label="Site menu"
        tabIndex={-1}
        className={cn(
          "absolute right-0 top-0 flex h-full w-[min(88vw,380px)] flex-col bg-cream-50 shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-cream-300 px-5 py-4">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
            className="flex size-10 items-center justify-center rounded-full border border-cream-300 text-forest-700 transition-colors hover:border-forest-700/40"
          >
            <X className="size-4.5" strokeWidth={1.8} />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="divide-y divide-cream-300/80">
            {mainNav.map((item) => {
              const isOpen = expanded === item.label;
              return (
                <li key={item.label} className="py-1">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      tabIndex={open ? 0 : -1}
                      className="flex-1 py-3.5 font-serif text-[19px] text-forest-800"
                    >
                      {item.label}
                    </Link>
                    {item.children ? (
                      <button
                        type="button"
                        tabIndex={open ? 0 : -1}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                        aria-expanded={isOpen}
                        aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label} submenu`}
                        className={cn(
                          "flex size-8 items-center justify-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-180 border-forest-700 bg-forest-700 text-cream-50"
                            : "border-cream-300 text-forest-700",
                        )}
                      >
                        <ChevronDown className="size-4" strokeWidth={2} />
                      </button>
                    ) : null}
                  </div>

                  {item.children ? (
                    <ul
                      hidden={!isOpen}
                      className="mb-2 space-y-0.5 border-l border-cream-300 pl-4"
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            tabIndex={open && isOpen ? 0 : -1}
                            className="block py-2 text-[14px] text-ink-500 transition-colors hover:text-clay-600"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-4 border-t border-cream-300 px-5 py-5">
          <Button href="/book-a-tour" className="w-full" size="lg">
            Book a Tour
          </Button>
          <div className="space-y-2 text-[13.5px] text-ink-500">
            <a
              href={site.phoneHref}
              tabIndex={open ? 0 : -1}
              className="flex items-center gap-2.5 transition-colors hover:text-clay-600"
            >
              <Phone className="size-4 text-clay-500" strokeWidth={1.8} />
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              tabIndex={open ? 0 : -1}
              className="flex items-center gap-2.5 transition-colors hover:text-clay-600"
            >
              <Mail className="size-4 text-clay-500" strokeWidth={1.8} />
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
