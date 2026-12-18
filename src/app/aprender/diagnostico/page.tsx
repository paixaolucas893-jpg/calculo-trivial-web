import type { Metadata } from "next";
import Link from "next/link";
import Diagnostico from "@/components/diagnostico/Diagnostico";

export const metadata: Metadata = {
  title: "Teste diagnóstico: por onde começar na trilha",
  description:
    "Responda 16 questões rápidas, duas de cada aula, e descubra seu ponto de partida na trilha do Cálculo Trivial — do pré-cálculo às integrais.",
};

export default function DiagnosticoPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Teste diagnóstico</span>
      </nav>
      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Diagnóstico
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Por onde você deve começar?
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
          Dezesseis questões rápidas, duas de cada aula da trilha. Sem gabarito na
          hora: no fim, a gente indica seu ponto de partida e você pode
          desbloquear as aulas que já domina.
        </p>
      </div>
      <div className="mt-10 max-w-[68ch]">
        <Diagnostico />
      </div>
    </div>
  );
}
