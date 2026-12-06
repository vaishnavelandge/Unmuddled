"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "./ThemeSwitch";

const TABS = [
  {
    href: "/",
    label: "Today",
    match: (p: string) => p === "/" || p.startsWith("/drop/"),
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
  {
    href: "/path/",
    label: "Path",
    match: (p: string) => p.startsWith("/path"),
    icon: (
      <>
        <circle cx="6" cy="19" r="2.5" />
        <circle cx="18" cy="5" r="2.5" />
        <path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5" />
      </>
    ),
  },
  {
    href: "/library/",
    label: "Library",
    match: (p: string) => p.startsWith("/library"),
    icon: (
      <>
        <path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z" />
        <path d="M8 7h8" />
      </>
    ),
  },
  {
    href: "/you/",
    label: "You",
    match: (p: string) => p.startsWith("/you") || p.startsWith("/onboarding") || p.startsWith("/how-drops"),
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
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
        <Link href="/" className="display wordmark text-[30px] leading-none" aria-label="Unmuddled, today">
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
              className={`flex min-h-12 min-w-16 flex-col items-center gap-0.5 rounded-[14px] px-2 py-1.5 font-mono text-[11px] font-medium tracking-[.06em] uppercase ${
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
