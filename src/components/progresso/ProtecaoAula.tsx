"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  aulaAnterior,
  estaDesbloqueada,
  type AulaId,
} from "@/lib/trilha";
import { useProgresso, useProgressoCarregado } from "./useProgresso";

export default function ProtecaoAula({
  aulaId,
  children,
}: {
  aulaId: AulaId;
  children: ReactNode;
}) {
  const progresso = useProgresso();
  const carregado = useProgressoCarregado();
  const desbloqueada = estaDesbloqueada(aulaId, progresso);

  if (!carregado) {
    return (
      <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6" aria-busy="true">
        <p className="text-texto-secundario">Carregando seu progresso…</p>
      </div>
    );
  }

  if (!desbloqueada) {
    const anterior = aulaAnterior(aulaId);
    return (
      <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6">
        <div className="max-w-[68ch] rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
          <p className="text-4xl" aria-hidden="true">
            🔒
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-texto">
            Aula bloqueada
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            Para desbloquear esta aula, termine as atividades de{" "}
            <strong className="text-texto">{anterior?.titulo}</strong> com
            pelo menos <strong className="text-texto">80% de acertos</strong>{" "}
            (8 de 10 questões). Seu progresso fica salvo neste navegador.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`${anterior?.href}/atividades`}
              className="flex min-h-12 items-center justify-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
            >
              Fazer as atividades de {anterior?.titulo}
            </Link>
            <Link
              href="/aprender"
              className="flex min-h-12 items-center justify-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
            >
              Ver a trilha
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
