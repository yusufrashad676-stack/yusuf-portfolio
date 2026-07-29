import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yusuf — Software Engineer",
    short_name: "Yusuf",
    description: "Software Engineer building intelligent systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F7F4",
    theme_color: "#C8A96A",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
