"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BANCO_AFIM_QUADRATICA,
  BANCO_CONTINUIDADE,
  BANCO_DERIVADAS,
  BANCO_EXPONENCIAL_LOGARITMO,
  BANCO_TRIGONOMETRIA,
  BANCO_APLICACOES_DERIVADA,
  BANCO_APLICACOES_INTEGRAL,
  BANCO_FUNCOES,
  BANCO_INTEGRAIS,
  BANCO_LIMITES,
  type Questao,
} from "@/lib/questoes";
import {
  lerProgresso,
  NOTA_MINIMA,
  salvarProgresso,
  TRILHA,
  type AulaId,
} from "@/lib/trilha";

const BANCOS: Record<AulaId, Questao[]> = {
  funcoes: BANCO_FUNCOES,
  "funcao-afim-e-quadratica": BANCO_AFIM_QUADRATICA,
  "exponencial-e-logaritmo": BANCO_EXPONENCIAL_LOGARITMO,
  trigonometria: BANCO_TRIGONOMETRIA,
  "aplicacoes-da-derivada": BANCO_APLICACOES_DERIVADA,
  "aplicacoes-da-integral": BANCO_APLICACOES_INTEGRAL,
  limites: BANCO_LIMITES,
  continuidade: BANCO_CONTINUIDADE,
  derivadas: BANCO_DERIVADAS,
  integrais: BANCO_INTEGRAIS,
};

// Duas questões por aula: uma de cálculo e uma de conceito.
const ITENS = TRILHA.flatMap((aula) =>
  [2, 22].map((indice) => ({ aula, questao: BANCOS[aula.id][indice] })),
);

export default function Diagnostico() {
  const [respostas, setRespostas] = useState<Record<string, number>>({});
  const [aplicado, setAplicado] = useState(false);
  const respondidas = Object.keys(respostas).length;
  const terminou = respondidas === ITENS.length;

  const porAula = useMemo(
    () =>
      TRILHA.map((aula) => ({
        aula,
        acertos: ITENS.filter(
          (item) =>
            item.aula.id === aula.id &&
            respostas[item.questao.id] === item.questao.answer,
        ).length,
      })),
    [respostas],
  );

  const recomendada =
    porAula.find((item) => item.acertos < 2)?.aula ?? TRILHA[TRILHA.length - 1];
  const indiceRecomendada = TRILHA.findIndex((a) => a.id === recomendada.id);

  function aplicar() {
    const progresso = lerProgresso();
    TRILHA.slice(0, indiceRecomendada).forEach((aula) => {
      progresso.melhores[aula.id] = Math.max(
        progresso.melhores[aula.id] ?? 0,
        NOTA_MINIMA,
      );
    });
    salvarProgresso(progresso);
    setAplicado(true);
  }

  return (
    <div>
      <p aria-live="polite" className="font-medium text-texto">
        {respondidas} de {ITENS.length} respondidas
      </p>
      <div
        className="mt-3 h-3 overflow-hidden rounded-full bg-borda"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-primaria transition-all"
          style={{ width: `${(respondidas / ITENS.length) * 100}%` }}
        />
      </div>

      <ol className="mt-10 space-y-8">
        {ITENS.map(({ aula, questao }, indice) => {
          const escolha = respostas[questao.id];
          return (
            <li
              key={questao.id}
              className="rounded-2xl border border-borda bg-superficie p-6"
            >
              <p className="text-sm font-medium uppercase tracking-[0.14em] text-primaria">
                {aula.titulo}
              </p>
              <fieldset className="mt-2">
                <legend className="text-lg font-bold text-texto">
                  {indice + 1}. {questao.prompt}
                </legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {questao.options.map((opcao, oi) => (
                    <label
                      key={opcao}
                      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-texto transition-colors hover:border-primaria ${
                        escolha === oi
                          ? "border-primaria bg-primaria/10"
                          : "border-borda"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`diagnostico-${questao.id}`}
                        checked={escolha === oi}
                        onChange={() =>
                          setRespostas((prev) => ({
                            ...prev,
                            [questao.id]: oi,
                          }))
                        }
                        className="h-5 w-5 accent-[#4f46e5]"
                      />
                      {opcao}
                    </label>
                  ))}
                </div>
              </fieldset>
            </li>
          );
        })}
      </ol>

      {terminou && (
        <div className="anim-fade-up mt-10 rounded-2xl bg-profundo p-6 text-texto-claro sm:p-8">
          <h2 className="text-2xl font-bold">Seu ponto de partida</h2>
          <ul className="mt-4 space-y-2 text-texto-claro-secundario">
            {porAula.map(({ aula, acertos }) => (
              <li key={aula.id}>
                {acertos === 2 ? "✓" : acertos === 1 ? "◐" : "○"} {aula.titulo}:{" "}
                {acertos}/2
              </li>
            ))}
          </ul>
          <p className="mt-5 leading-relaxed">
            Recomendamos começar por{" "}
            <strong>{recomendada.titulo}</strong>
            {indiceRecomendada > 0
              ? " — você já domina o que vem antes."
              : " — é a base de toda a trilha."}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {indiceRecomendada > 0 && !aplicado && (
              <button
                type="button"
                onClick={aplicar}
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
              >
                Desbloquear até {recomendada.titulo}
              </button>
            )}
            <Link
              href={recomendada.href}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-texto-claro-secundario/50 px-6 font-medium text-texto-claro transition-colors hover:border-ciano hover:text-ciano"
            >
              {aplicado ? "Desbloqueado! Ir para a aula →" : "Ir para a aula →"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
