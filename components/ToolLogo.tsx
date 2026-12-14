"use client";
import { useState } from "react";

/**
 * The tool's own logo, fetched at view time from Google's public site-icon service
 * (nothing is downloaded into this project). Falls back to the first letter.
 */
export function logoUrl(siteUrl: string, size = 128) {
  return `https://www.google.com/s2/favicons?domain=${new URL(siteUrl).hostname}&sz=${size}`;
}

export function ToolLogo({ name, url, size = 44 }: { name: string; url: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const box = { width: size, height: size, borderRadius: Math.round(size * 0.24) };
  if (failed)
    return (
      <span aria-hidden="true" className="display flex flex-none items-center justify-center bg-soft text-muted" style={{ ...box, fontSize: Math.round(size * 0.42) }}>
        {name.charAt(0).toUpperCase()}
      </span>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logoUrl(url, size > 48 ? 256 : 128)} alt="" aria-hidden="true" loading="lazy" onError={() => setFailed(true)} className="flex-none bg-white object-cover shadow-[0_0_0_1px_var(--line)]" style={box} />
  );
}
