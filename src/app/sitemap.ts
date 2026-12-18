import type { MetadataRoute } from "next";

const BASE_URL = "https://calculo-trivial-web.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/aprender",
    "/aprender/funcoes",
    "/aprender/funcoes/atividades",
    "/aprender/limites",
    "/aprender/limites/atividades",
    "/aprender/continuidade",
    "/aprender/continuidade/atividades",
    "/aprender/derivadas",
    "/aprender/derivadas/atividades",
    "/aprender/integrais",
    "/aprender/integrais/atividades",
    "/aprender/funcao-afim-e-quadratica",
    "/aprender/funcao-afim-e-quadratica/atividades",
    "/suporte",
  ];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
