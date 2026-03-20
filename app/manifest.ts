import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TexFit",
    short_name: "TexFit",
    description: "App de academia com treino personalizado e evolucao",
    start_url: "/treinos",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0a0f12",
    theme_color: "#0a0f12",
    lang: "pt-BR",
    icons: [
      {
        src: "/icon?size=192",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon?size=512",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
