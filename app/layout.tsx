import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter_Tight, Manrope, Sora } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { PwaClient } from "@/components/PwaClient";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Garden (the default theme) fonts load first; the other themes' fonts load only when used.
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400" });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: "800", preload: false });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: "600", preload: false });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], preload: false });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Unmuddled: AI, made clear", template: "%s · Unmuddled" },
  description: "One small AI thing a day, explained for your job. Five minutes, on your phone.",
  applicationName: "Unmuddled",
  appleWebApp: { capable: true, title: "Unmuddled", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

const fontVars = [instrument, interTight, bricolage, sora, manrope].map((f) => f.variable).join(" ");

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
