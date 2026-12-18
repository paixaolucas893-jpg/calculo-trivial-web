import type { Metadata } from "next";
import Link from "next/link";
import { BANCO_EXPONENCIAL_LOGARITMO } from "@/lib/questoes";

export const metadata: Metadata = {
  title: "Exercícios de Exponencial e logaritmo com respostas explicadas",
  description:
    "Lista de exercícios de exponencial e logaritmo com respostas explicadas: crescimento exponencial, logaritmo como expoente e propriedades. Tente resolver antes de abrir cada gabarito comentado.",
};

export default function ExerciciosPage() {
  const exercicios = BANCO_EXPONENCIAL_LOGARITMO.slice(0, 12);
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <Link href="/aprender/exponencial-e-logaritmo" className="font-medium text-primaria hover:underline">
          Exponencial e logaritmo
        </Link>{" "}
        <span aria-hidden="true">›</span> 
        <span aria-current="page">Exercícios</span>
      </nav>
      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Exercícios resolvidos
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Exercícios de Exponencial e logaritmo com respostas explicadas
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
          Tente resolver cada questão no papel antes de abrir o gabarito
          comentado. Para treinar com questões novas e desbloquear a próxima
          aula, faça as 
          <Link href="/aprender/exponencial-e-logaritmo/atividades" className="font-medium text-primaria hover:underline">
            atividades interativas de Exponencial e logaritmo
          </Link>
          .
        </p>
      </div>
      <ol className="mt-10 max-w-[68ch] space-y-6">
        {exercicios.map((q, i) => (
          <li key={q.id} className="rounded-2xl border border-borda bg-superficie p-6">
            <h2 className="text-lg font-bold text-texto">
              {i + 1}. {q.prompt}
            </h2>
            <ul className="mt-4 space-y-2 text-texto-secundario">
              {q.options.map((opcao, oi) => (
                <li key={opcao}>
                  {"abcd"[oi]}) {opcao}
                </li>
              ))}
            </ul>
            <details className="mt-4">
              <summary className="min-h-11 cursor-pointer font-medium text-primaria">
                Ver gabarito comentado
              </summary>
              <p className="mt-3 rounded-xl bg-sucesso/10 px-4 py-3 leading-relaxed text-texto">
                <strong>
                  Resposta: {"abcd"[q.answer]}) {q.options[q.answer]}. 
                </strong>
                {q.explanation}
              </p>
            </details>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex max-w-[68ch] flex-col gap-3 sm:flex-row">
        <Link
          href="/aprender/exponencial-e-logaritmo"
          className="inline-flex min-h-12 items-center justify-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
        >
          Voltar para a aula
        </Link>
        <Link
          href="/aprender/exponencial-e-logaritmo/atividades"
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
        >
          Fazer atividades interativas
        </Link>
      </div>
    </div>
  );
}
