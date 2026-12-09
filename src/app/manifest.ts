import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DevFest Caracas 2026",
    short_name: "DevFest CCS",
    start_url: "/",
    display: "standalone",
    background_color: "#f0f0f0",
    theme_color: "#f0f0f0",
    lang: "es-VE",
    icons: [{ src: "/brand/gdg-logo.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
