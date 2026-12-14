import type { Metadata, Viewport } from "next";
import { Caveat, Mona_Sans, Young_Serif } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { PwaClient } from "@/components/PwaClient";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Young Serif for the big headings and the wordmark; Mona Sans (with its width axis)
// for everything else; Caveat only for the handwritten "checked" stamp and notes.
const young = Young_Serif({ variable: "--font-young", subsets: ["latin"], weight: "400" });
const mona = Mona_Sans({ variable: "--font-mona", subsets: ["latin"], axes: ["wdth"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: "600" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Unmuddled: AI tools, explained like you're 10", template: "%s · Unmuddled" },
  description: "A directory of interesting AI tools, each explained simply, with lessons to learn their features.",
  applicationName: "Unmuddled",
  openGraph: {
    type: "website",
    siteName: "Unmuddled",
    title: "Unmuddled: AI tools, explained like you're 10",
    description: "A directory of interesting AI tools, each explained simply, with lessons to learn their features.",
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { capable: true, title: "Unmuddled", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

const fontVars = [young, mona, caveat].map((f) => f.variable).join(" ");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" data-theme="light" className={`${fontVars} antialiased`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" id="theme-color" content="#F2F2F4" />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body>
        <AppShell>{children}</AppShell>
        <PwaClient />
      </body>
    </html>
  );
}
