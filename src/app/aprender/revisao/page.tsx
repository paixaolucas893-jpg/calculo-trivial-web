import type { Metadata } from "next";
import Link from "next/link";
import RevisaoErros from "@/components/progresso/RevisaoErros";

export const metadata: Metadata = {
  title: "Revisão dos meus erros",
  description:
    "Revise as questões que você errou nas atividades do Cálculo Trivial e tire cada uma do caderno de erros acertando na revisão.",
  robots: { index: false, follow: false },
};

export default function RevisaoPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Revisão dos meus erros</span>
      </nav>
      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Caderno de erros
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Revisão dos meus erros
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
          As questões que você errou nas atividades ficam guardadas neste
          navegador. Acerte cada uma aqui e ela sai do caderno.
        </p>
      </div>
      <div className="mt-10 max-w-[68ch]">
        <RevisaoErros />
      </div>
    </div>
  );
}
