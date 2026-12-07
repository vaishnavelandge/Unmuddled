"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "./ThemeSwitch";

const TABS = [
  {
    href: "/",
    label: "Explore",
    match: (p: string) => p === "/" || p.startsWith("/tools/"),
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </>
    ),
  },
  {
    href: "/categories/",
    label: "Categories",
    match: (p: string) => p.startsWith("/categories"),
    icon: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="2" />
        <rect x="13" y="4" width="7" height="7" rx="2" />
        <rect x="4" y="13" width="7" height="7" rx="2" />
        <rect x="13" y="13" width="7" height="7" rx="2" />
      </>
    ),
  },
  {
    href: "/new/",
    label: "New",
    match: (p: string) => p.startsWith("/new"),
    icon: (
      <>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
        <path d="M10 20a2 2 0 0 0 4 0" />
      </>
    ),
  },
];

/** Phone-shaped app: header, one scrolling column, bottom tab bar. Centred on bigger screens. */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[640px] flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <header className="flex items-center justify-between px-5 pt-5 pb-3">
        <Link href="/" className="display wordmark text-[30px] leading-none" aria-label="Unmuddled, explore tools">
          {"Unmuddled".split("").map((c, i) => (
            <span key={i} aria-hidden="true">
              {c}
            </span>
          ))}
        </Link>
        <ThemeSwitch />
      </header>
      <main id="main" className="flex-1 px-5 pt-1 pb-32">
        {children}
      </main>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[640px] justify-around border-t border-line bg-nav px-2 pt-2 pb-[max(14px,env(safe-area-inset-bottom))]"
      >
        {TABS.map((t) => {
          const active = t.match(pathname);
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-12 min-w-20 flex-col items-center gap-0.5 rounded-[14px] px-2 py-1.5 font-mono text-[11px] font-medium tracking-[.06em] uppercase ${
                active ? "bg-soft text-accent-text" : "text-muted hover:text-ink"
              }`}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {t.icon}
              </svg>
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
