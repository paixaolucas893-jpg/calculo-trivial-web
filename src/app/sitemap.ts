import type { MetadataRoute } from "next";

const BASE_URL = "https://calculo-trivial-web.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/aprender",
    "/aprender/funcoes",
    "/aprender/funcoes/atividades",
    "/suporte",
  ];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
