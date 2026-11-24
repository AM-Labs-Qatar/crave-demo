import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Crave Holding",
    short_name: "Crave",
    description: "Pickup menus for Float, Aseer Time, and BAG",
    start_url: "/",
    display: "standalone",
    background_color: "#14110F",
    theme_color: "#14110F",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
