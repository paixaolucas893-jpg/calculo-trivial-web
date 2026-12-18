"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const ITENS = [
  { titulo: "Funções", href: "/aprender/funcoes", tags: "funcao f(x) dominio imagem maquina" },
  { titulo: "Exercícios de Funções", href: "/aprender/funcoes/exercicios", tags: "exercicios funcoes gabarito" },
  { titulo: "Função afim e quadrática", href: "/aprender/funcao-afim-e-quadratica", tags: "reta parabola vertice raizes inclinacao" },
  { titulo: "Exercícios de função afim e quadrática", href: "/aprender/funcao-afim-e-quadratica/exercicios", tags: "exercicios afim quadratica gabarito" },
  { titulo: "Exponencial e logaritmo", href: "/aprender/exponencial-e-logaritmo", tags: "exponencial logaritmo log crescimento" },
  { titulo: "Exercícios de exponencial e logaritmo", href: "/aprender/exponencial-e-logaritmo/exercicios", tags: "exercicios exponencial logaritmo gabarito" },
  { titulo: "Trigonometria", href: "/aprender/trigonometria", tags: "seno cosseno tangente circulo angulo" },
  { titulo: "Exercícios de trigonometria", href: "/aprender/trigonometria/exercicios", tags: "exercicios seno cosseno gabarito" },
  { titulo: "Limites", href: "/aprender/limites", tags: "limite aproximacao laterais fatoracao" },
  { titulo: "Exercícios de Limites", href: "/aprender/limites/exercicios", tags: "exercicios limites gabarito" },
  { titulo: "Continuidade", href: "/aprender/continuidade", tags: "continuidade buraco salto assintota" },
  { titulo: "Exercícios de Continuidade", href: "/aprender/continuidade/exercicios", tags: "exercicios continuidade gabarito" },
  { titulo: "Derivadas", href: "/aprender/derivadas", tags: "derivada tangente velocidade potencia" },
  { titulo: "Exercícios de Derivadas", href: "/aprender/derivadas/exercicios", tags: "exercicios derivadas gabarito" },
  { titulo: "Integrais", href: "/aprender/integrais", tags: "integral area antiderivada teorema fundamental" },
  { titulo: "Exercícios de Integrais", href: "/aprender/integrais/exercicios", tags: "exercicios integrais gabarito" },
  { titulo: "Aplicações da derivada", href: "/aprender/aplicacoes-da-derivada", tags: "maximo minimo otimizacao ponto critico crescimento" },
  { titulo: "Exercícios de aplicações da derivada", href: "/aprender/aplicacoes-da-derivada/exercicios", tags: "exercicios maximo minimo otimizacao gabarito" },
  { titulo: "Aplicações da integral", href: "/aprender/aplicacoes-da-integral", tags: "area entre curvas volume revolucao valor medio" },
  { titulo: "Exercícios de aplicações da integral", href: "/aprender/aplicacoes-da-integral/exercicios", tags: "exercicios area volume gabarito" },
  { titulo: "Laboratório de gráficos", href: "/aprender/laboratorio", tags: "grafico interativo slider parabola seno exponencial" },
  { titulo: "Teste diagnóstico", href: "/aprender/diagnostico", tags: "teste nivel comecar diagnostico" },
  { titulo: "Revisão dos meus erros", href: "/aprender/revisao", tags: "erros revisao caderno" },
];

function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export default function BuscaAulas() {
  const [termo, setTermo] = useState("");
  const resultados = useMemo(() => {
    const busca = normalizar(termo.trim());
    if (!busca) return [];
    return ITENS.filter((item) =>
      normalizar(`${item.titulo} ${item.tags}`).includes(busca),
    );
  }, [termo]);

  return (
    <div className="rounded-2xl border border-borda bg-superficie p-6">
      <label htmlFor="busca-aulas" className="font-medium text-texto">
        Buscar aula, exercício ou ferramenta
      </label>
      <input
        id="busca-aulas"
        type="search"
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
        placeholder="Ex.: limite, vértice, derivada, exercícios…"
        className="mt-3 min-h-12 w-full rounded-xl border border-borda bg-fundo px-4 text-texto placeholder:text-texto-secundario"
      />
      {termo.trim() && (
        <div aria-live="polite" className="mt-4">
          {resultados.length > 0 ? (
            <ul className="space-y-2">
              {resultados.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center justify-between rounded-xl border border-borda px-4 font-medium text-texto transition-colors hover:border-primaria hover:text-primaria"
                  >
                    {item.titulo}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-texto-secundario">
              Nada encontrado para “{termo}”. Tente “limites”, “derivadas” ou
              “exercícios”.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
