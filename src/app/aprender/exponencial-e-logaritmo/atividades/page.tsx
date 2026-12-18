import type { Metadata } from "next";
import Link from "next/link";
import AtividadesAula from "@/components/atividades/AtividadesAula";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import { BANCO_EXPONENCIAL_LOGARITMO } from "@/lib/questoes";

export const metadata: Metadata = {
  title: "Atividades de Exponencial e Logaritmo",
  description:
    "Dez atividades interativas sobre exponencial e logaritmo, com feedback imediato e explicação de cada resposta. Sem criar conta.",
};

export default function AtividadesPage() {
  return (
    <ProtecaoAula aulaId="exponencial-e-logaritmo">
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-16">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">Aprender</Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <Link href="/aprender/exponencial-e-logaritmo" className="font-medium text-primaria hover:underline">Exponencial e logaritmo</Link>{" "}
        <span aria-hidden="true">›</span> <span aria-current="page">Atividades</span>
      </nav>
      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">Pré-cálculo · Prática</p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Atividades: Exponencial e logaritmo
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
          Responda no seu ritmo: cada questão mostra na hora se você acertou e
          explica o porquê. Seu progresso fica salvo neste navegador, sem precisar de conta.
        </p>
      </div>
      <div className="mt-10 max-w-[68ch]">
        <AtividadesAula aulaId="exponencial-e-logaritmo" banco={BANCO_EXPONENCIAL_LOGARITMO} />
      </div>
    </div>
    </ProtecaoAula>
  );
}
