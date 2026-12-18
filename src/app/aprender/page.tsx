import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aprender",
  description:
    "Aulas públicas de matemática do Cálculo Trivial, direto no navegador e sem precisar criar conta. Comece pela aula de Funções.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

export default function AprenderPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 lg:py-20">
      <p className="font-medium uppercase tracking-[0.18em] text-primaria">
        Aulas públicas
      </p>
      <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
        Aprenda matemática no navegador
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-texto-secundario">
        Sem criar conta e sem instalar nada: cada aula traz a explicação, um
        exemplo resolvido passo a passo e exercícios com gabarito pra você
        conferir depois de tentar.
      </p>

      <article className="mt-12 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Aula 1 · Nível introdutório
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Funções: a regra que transforma entrada em saída
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            O que é uma função, como ler a notação f(x) sem medo e como o
            gráfico conta a história da regra. É a base de praticamente tudo
            que vem depois no cálculo.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Conceito e notação, sem jargão desnecessário</li>
            <li>✓ Exemplo resolvido com tabela e gráfico</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <Link
            href="/aprender/funcoes"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/funcoes/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-ciano">f(x) = 2x + 1</p>
            <p className="mt-3 text-texto-claro-secundario">
              Entra um número, sai outro — sempre pela mesma regra.
            </p>
          </div>
        </div>
      </article>

      <div className="mt-10 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
        <h2 className="text-2xl font-bold tracking-tight text-texto">
          Novas aulas a caminho
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-texto-secundario">
          Estamos preparando as próximas aulas públicas. Enquanto isso, você
          pode continuar estudando pelo aplicativo Cálculo Trivial no
          Android.
        </p>
        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 items-center font-medium text-primaria hover:underline"
        >
          Baixar na Google Play →
        </a>
      </div>
    </div>
  );
}
