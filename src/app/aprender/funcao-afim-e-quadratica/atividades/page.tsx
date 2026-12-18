import type { Metadata } from "next";
import Link from "next/link";
import AtividadesAula from "@/components/atividades/AtividadesAula";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import { BANCO_AFIM_QUADRATICA } from "@/lib/questoes";

export const metadata: Metadata = {
  title: "Atividades de Função Afim e Quadrática",
  description:
    "Dez atividades interativas sobre função afim e quadrática, com feedback imediato e explicação de cada resposta. Sem criar conta.",
};

export default function AtividadesPage() {
  return (
    <ProtecaoAula aulaId="funcao-afim-e-quadratica">
    <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 lg:py-16">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">Aprender</Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <Link href="/aprender/funcao-afim-e-quadratica" className="font-medium text-primaria hover:underline">Função afim e quadrática</Link>{" "}
        <span aria-hidden="true">›</span> <span aria-current="page">Atividades</span>
      </nav>
      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">Pré-cálculo · Prática</p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Atividades: Função afim e quadrática
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
          Responda no seu ritmo: cada questão mostra na hora se você acertou e
          explica o porquê. Seu progresso fica salvo neste navegador, sem precisar de conta.
        </p>
      </div>
      <div className="mt-10 max-w-[68ch]">
        <AtividadesAula aulaId="funcao-afim-e-quadratica" banco={BANCO_AFIM_QUADRATICA} />
      </div>
    </div>
    </ProtecaoAula>
  );
}
