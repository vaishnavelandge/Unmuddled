import Link from "next/link";
import { PageShell } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <PageShell>
      <div className="max-w-[640px] py-10">
        <p className="font-display text-[56px] leading-none font-semibold">
          <span className="rounded-md bg-signal px-2 text-ink">404</span>
        </p>
        <h1 className="mt-6 font-display text-4xl font-semibold">This page doesn&rsquo;t exist.</h1>
        <p className="mt-3">The link may be old, or the Drop number may be wrong.</p>
        <div className="mt-6 flex gap-5">
          <Link href="/" className="text-cobalt underline underline-offset-2">Today&rsquo;s Drop</Link>
          <Link href="/archive/" className="text-cobalt underline underline-offset-2">All Drops</Link>
        </div>
      </div>
    </PageShell>
  );
}
