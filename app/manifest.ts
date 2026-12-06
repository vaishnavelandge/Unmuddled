import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Plainly",
    short_name: "Plainly",
    description: "One useful AI thing a day, explained for your job.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F4F6FA",
    theme_color: "#14161F",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
