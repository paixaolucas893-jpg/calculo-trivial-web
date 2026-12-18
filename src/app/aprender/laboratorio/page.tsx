import type { Metadata } from "next";
import Link from "next/link";
import LaboratorioGraficos from "@/components/laboratorio/LaboratorioGraficos";

export const metadata: Metadata = {
  title: "Laboratório de gráficos interativos",
  description:
    "Mexa nos coeficientes e veja o gráfico mudar ao vivo: função afim, quadrática, exponencial e seno, com ponto móvel e reta tangente mostrando a derivada.",
};

export default function LaboratorioPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Laboratório de gráficos</span>
      </nav>
      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Laboratório
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Laboratório de gráficos interativos
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
          Arraste os controles e veja o que cada coeficiente faz com o
          gráfico. O ponto vermelho anda pela curva e a reta tracejada mostra
          a derivada naquele ponto.
        </p>
      </div>
      <div className="mt-10">
        <LaboratorioGraficos />
      </div>
    </div>
  );
}
