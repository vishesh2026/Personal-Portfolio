import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vishesh Kumawat Portfolio",
    short_name: "Vishesh",
    description: "A portfolio Progressive Web App built by Vishesh Kumawat",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [],
    screenshots: [],
  };
}
