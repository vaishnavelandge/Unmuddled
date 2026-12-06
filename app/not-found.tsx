import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-6">
      <p className="text-[14px] font-semibold text-muted">404</p>
      <h1 className="display mt-1 text-[34px] leading-tight">This page doesn&rsquo;t exist.</h1>
      <p className="mt-2">The link may be old, or the Drop number may be wrong.</p>
      <div className="mt-5 flex gap-5">
        <Link href="/" className="link">
          Today&rsquo;s Drop
        </Link>
        <Link href="/library/" className="link">
          Library
        </Link>
      </div>
    </div>
  );
}
