import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-[1040px] items-center justify-between px-4 py-4 md:px-8">
      <Link href="/" className="flex items-center gap-2 font-display text-[22px] font-semibold" aria-label="Plainly, home">
        <span aria-hidden="true" className="inline-flex size-8 items-center justify-center rounded-md bg-signal text-ink">
          P
        </span>
        <span aria-hidden="true">Plainly</span>
      </Link>
      <nav aria-label="Main">
        <ul className="flex items-center gap-1 text-[15px]">
          <li>
            <Link className="rounded-md px-2.5 py-2 hover:bg-card" href="/">
              Today
            </Link>
          </li>
          <li>
            <Link className="rounded-md px-2.5 py-2 hover:bg-card" href="/archive/">
              Archive
            </Link>
          </li>
          <li>
            <Link className="rounded-md px-2.5 py-2 hover:bg-card" href="/settings/">
              Settings
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-16 w-full max-w-[1040px] border-t border-rule px-4 py-8 text-[15px] text-muted md:px-8">
      <p>
        Plainly: one useful AI thing, explained for your job.{" "}
        <Link href="/how-drops-are-made/" className="text-cobalt underline underline-offset-2">
          How Drops are made
        </Link>
      </p>
      <p className="mt-1">Your answers stay on this device. No accounts, no tracking.</p>
    </footer>
  );
}

/** Desktop: masthead rail on the left like a newspaper; mobile: one 640px column. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return <main id="main" className="mx-auto w-full max-w-[1040px] flex-1 px-4 md:px-8">{children}</main>;
}
