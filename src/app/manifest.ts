import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Devgiri Dental Solutions",
    short_name: "Devgiri Dental",
    start_url: "/en",
    display: "standalone",
    background_color: "#fcfbf8",
    theme_color: "#eaf4f0",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
