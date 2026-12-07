export function ArrowOut({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

/** Opens the tool's own site in a new tab. */
export function TryLink({ url, children, className }: { url: string; children: React.ReactNode; className: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens the tool&rsquo;s site in a new tab)</span>
    </a>
  );
}
