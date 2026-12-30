"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { t } from "@/content/mn";

const links = [
  { href: "/ask", label: t.nav.ask },
  { href: "/lawyers", label: t.nav.lawyers },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-20 border-b border-line bg-paper"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          transitionTypes={["back"]}
          aria-label={t.nav.home}
          className="flex min-h-11 items-center font-display text-2xl font-semibold text-khadag-text"
        >
          {t.brand}
        </Link>
        <nav aria-label={t.nav.label} className="flex gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
              className="flex min-h-11 items-center rounded-lg px-3 font-medium text-muted transition-colors duration-200 ease-out hover:text-ink aria-[current=page]:bg-khadag-soft aria-[current=page]:text-ink sm:px-4"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
