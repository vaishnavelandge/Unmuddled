import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { PwaClient } from "@/components/PwaClient";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// One type family for all three themes. Each theme tunes the variable axes (weight, width,
// optical size) of Bricolage Grotesque in globals.css instead of swapping typefaces.
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz", "wdth"] });
const instrumentSans = Instrument_Sans({ variable: "--font-instrument-sans", subsets: ["latin"], axes: ["wdth"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["500", "700"] });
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
  appleWebApp: { capable: true, title: "Unmuddled", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

const fontVars = [bricolage, instrumentSans, mono, caveat].map((f) => f.variable).join(" ");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" data-theme="garden" className={`${fontVars} antialiased`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" id="theme-color" content="#F3F6F2" />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body>
        <AppShell>{children}</AppShell>
        <PwaClient />
      </body>
    </html>
  );
}
