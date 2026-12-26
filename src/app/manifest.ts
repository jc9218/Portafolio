import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Juan Camilo López Espitia | Desarrollador Full Stack & Líder Técnico",
    short_name: "JC López",
    description:
      "Portafolio profesional de Juan Camilo López Espitia: Desarrollador Full Stack y Líder Técnico (+10 años) en Next.js, comercio headless, IA y cloud.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0d12",
    theme_color: "#0b0d12",
    lang: "es",
    icons: [
      {
        src: "/icon",
        sizes: "64x64",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
