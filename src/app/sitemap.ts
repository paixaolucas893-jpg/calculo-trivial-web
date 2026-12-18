import type { MetadataRoute } from "next";

const BASE_URL = "https://calculo-trivial-web.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/aprender",
    "/aprender/funcoes",
    "/aprender/funcoes/atividades",
    "/aprender/funcoes/exercicios",
    "/aprender/exponencial-e-logaritmo",
    "/aprender/exponencial-e-logaritmo/atividades",
    "/aprender/exponencial-e-logaritmo/exercicios",
    "/aprender/trigonometria",
  "/aprender/trigonometria/atividades",
  "/aprender/trigonometria/exercicios",
  "/aprender/limites",
    "/aprender/limites/atividades",
    "/aprender/limites/exercicios",
    "/aprender/continuidade",
    "/aprender/continuidade/atividades",
    "/aprender/continuidade/exercicios",
    "/aprender/derivadas",
    "/aprender/derivadas/atividades",
    "/aprender/derivadas/exercicios",
    "/aprender/integrais",
    "/aprender/integrais/atividades",
    "/aprender/integrais/exercicios",
  "/aprender/aplicacoes-da-derivada",
  "/aprender/aplicacoes-da-derivada/atividades",
  "/aprender/aplicacoes-da-derivada/exercicios",
    "/aprender/funcao-afim-e-quadratica",
    "/aprender/funcao-afim-e-quadratica/atividades",
    "/aprender/funcao-afim-e-quadratica/exercicios",
    "/aprender/laboratorio",
    "/aprender/diagnostico",
    "/aprender/aplicacoes-da-integral",
  "/aprender/aplicacoes-da-integral/atividades",
  "/aprender/aplicacoes-da-integral/exercicios",
  "/suporte",
  ];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
