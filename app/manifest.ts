import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Unmuddled",
    short_name: "Unmuddled",
    description: "Interesting AI tools, each explained like you're 10, with lessons to learn them.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    // Light theme colours. In the app, the theme-color tag follows the chosen theme.
    background_color: "#F2F2F4",
    theme_color: "#F2F2F4",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
