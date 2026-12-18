"use client";

import Link from "next/link";
import {
  estaDesbloqueada,
  NOTA_MINIMA,
  totalErros,
  TRILHA,
} from "@/lib/trilha";
import { useProgresso, useProgressoCarregado } from "./useProgresso";

export default function PainelProgresso() {
  const progresso = useProgresso();
  const carregado = useProgressoCarregado();
  if (!carregado) return null;

  const concluidas = TRILHA.filter(
    (aula) => (progresso.melhores[aula.id] ?? 0) >= NOTA_MINIMA,
  ).length;
  const comecou = TRILHA.some((aula) => (progresso.melhores[aula.id] ?? 0) > 0);
  if (!comecou && totalErros(progresso) === 0) return null;

  const proxima =
    TRILHA.find(
      (aula) =>
        estaDesbloqueada(aula.id, progresso) &&
        (progresso.melhores[aula.id] ?? 0) < NOTA_MINIMA,
    ) ?? null;
  const erros = totalErros(progresso);
  const percentual = Math.round((concluidas / TRILHA.length) * 100);

  return (
    <section
      aria-label="Seu progresso na trilha"
      className="anim-fade-up rounded-2xl bg-profundo p-6 text-texto-claro sm:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-medium uppercase tracking-[0.18em] text-destaque">
            Seu progresso
          </p>
          <p className="mt-2 text-2xl font-bold">
            {concluidas} de {TRILHA.length} aulas concluídas · {percentual}%
          </p>
        </div>
        {proxima ? (
          <Link
            href={proxima.href}
            className="inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Continuar: {proxima.titulo} →
          </Link>
        ) : (
          <p className="font-medium text-destaque">Trilha completa. Parabéns!</p>
        )}
      </div>
      <div
        className="mt-5 h-3 overflow-hidden rounded-full bg-texto-claro/20"
        role="progressbar"
        aria-valuenow={percentual}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percentual}% da trilha concluída`}
      >
        <div
          className="h-full rounded-full bg-destaque transition-all"
          style={{ width: `${percentual}%` }}
        />
      </div>
      {erros > 0 && (
        <p className="mt-5 text-texto-claro-secundario">
          Você tem {erros} {erros === 1 ? "questão" : "questões"} no caderno
          de erros.{" "}
          <Link
            href="/aprender/revisao"
            className="font-medium text-destaque underline-offset-4 hover:underline"
          >
            Revisar meus erros →
          </Link>
        </p>
      )}
    </section>
  );
}
