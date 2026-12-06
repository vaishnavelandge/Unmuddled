import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Unmuddled",
    short_name: "Unmuddled",
    description: "One small AI thing a day, explained for your job.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    // Garden colours. In the app, the theme-color tag follows the chosen theme.
    background_color: "#F3F6F2",
    theme_color: "#F3F6F2",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
