import type { Metadata } from "next";
import Link from "next/link";
import AtividadesContinuidade from "@/components/atividades/AtividadesContinuidade";

export const metadata: Metadata = {
  title: "Atividades de Continuidade",
  description:
    "Dez atividades interativas sobre continuidade, com feedback imediato e explicação de cada resposta. Sem criar conta.",
};

export default function AtividadesPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 lg:py-16">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">Aprender</Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <Link href="/aprender/continuidade" className="font-medium text-primaria hover:underline">Continuidade</Link>{" "}
        <span aria-hidden="true">›</span> <span aria-current="page">Atividades</span>
      </nav>
      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">Aula 3 · Prática</p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Atividades: Continuidade
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
          Responda no seu ritmo: cada questão mostra na hora se você acertou e
          explica o porquê. Nada é salvo e não precisa de conta.
        </p>
      </div>
      <div className="mt-10 max-w-[68ch]">
        <AtividadesContinuidade />
      </div>
    </div>
  );
}
