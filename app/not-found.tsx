import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-6">
      <p className="label">404</p>
      <h1 className="display mt-2 text-[38px]">This page doesn&rsquo;t exist.</h1>
      <p className="mt-2">The link may be old, or the tool may have moved.</p>
      <Link href="/" className="link mt-5 inline-flex min-h-11 items-center">
        Explore all tools
      </Link>
    </div>
  );
}
