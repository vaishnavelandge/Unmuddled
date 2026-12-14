"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { HeaderSearch } from "./HeaderSearch";
import { ThemeSwitch } from "./ThemeSwitch";

const TABS = [
  {
    href: "/",
    label: "Explore",
    match: (p: string) => p === "/" || p.startsWith("/explore") || p.startsWith("/tools/"),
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
    label: "New this week",
    short: "New",
    match: (p: string) => p.startsWith("/new"),
    icon: (
      <>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
        <path d="M10 20a2 2 0 0 0 4 0" />
      </>
    ),
  },
  {
    href: "/learning/",
    label: "My learning",
    short: "Learning",
    match: (p: string) => p.startsWith("/learning"),
    icon: (
      <>
        <path d="M2 9l10-5 10 5-10 5z" />
        <path d="M6 11v5c3 2 9 2 12 0v-5" />
      </>
    ),
  },
] as { href: string; label: string; short?: string; match: (p: string) => boolean; icon: React.ReactNode }[];

/**
 * Phone and tablet: header, one column, bottom tab bar.
 * Desktop (1024px and up): sticky top bar with nav and search, no tab bar. Content up to 1440px wide.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <header className="relative z-30 bg-bg lg:sticky lg:top-0 lg:border-b lg:border-line lg:bg-nav">
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-4 px-5 pt-5 pb-3 sm:px-8 lg:min-h-18 lg:gap-7 lg:px-12 lg:py-3">
          <Link href="/" className="display wordmark flex-none text-[30px] leading-none" aria-label="Unmuddled, explore tools">
            {"Unmuddled".split("").map((c, i) => (
              <span key={i} aria-hidden="true">
                {c}
              </span>
            ))}
          </Link>
          <nav aria-label="Main" className="hidden gap-1 lg:flex">
            {TABS.map((t) => {
              const active = t.match(pathname);
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-[10px] px-3.5 text-[15px] font-semibold whitespace-nowrap ${
                    active ? "bg-soft text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {t.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto hidden min-w-0 flex-1 justify-end lg:flex">
            <Suspense fallback={null}>
              <HeaderSearch />
            </Suspense>
          </div>
          <div className="ml-auto flex-none lg:ml-0">
            <ThemeSwitch />
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-[1440px] flex-1 px-5 pt-1 pb-32 sm:px-8 lg:px-12 lg:pt-10 lg:pb-20">
        {children}
        {pathname !== "/" && (
          <footer className="mt-16 border-t border-line pt-6 text-[15px] text-muted">
            Spot a mistake, or want a tool added?{" "}
            <a
              href={`https://github.com/vaishnavelandge/Unmuddled/issues/new?title=${encodeURIComponent("Suggestion")}&body=${encodeURIComponent(`Page: ${pathname}\n\nWhat should change?\n`)}`}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
            >
              Tell me on GitHub
            </a>
          </footer>
        )}
      </main>
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-nav pt-2 pb-[max(14px,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto flex max-w-[640px] justify-around px-2">
          {TABS.map((t) => {
            const active = t.match(pathname);
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-12 min-w-0 flex-1 flex-col items-center gap-0.5 rounded-[14px] px-1 py-1.5 font-mono text-[11px] font-medium ${
                  active ? "bg-soft text-accent-text" : "text-muted hover:text-ink"
                }`}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {t.icon}
                </svg>
                {t.short ?? t.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
