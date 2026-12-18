"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Questao } from "@/lib/questoes";
import {
  lerProgresso,
  NOTA_MINIMA,
  proximaAula,
  registrarResultado,
  salvarProgresso,
  type AulaId,
} from "@/lib/trilha";

const POR_TENTATIVA = 10;

function embaralhar<T>(itens: T[]): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export default function AtividadesAula({
  aulaId,
  banco,
}: {
  aulaId: AulaId;
  banco: Questao[];
}) {
  const [selected, setSelected] = useState<(number | null)[]>(
    Array(POR_TENTATIVA).fill(null),
  );
  const registrado = useRef<string>("");

  const selecionar = useCallback(() => {
    const progresso = lerProgresso();
    const vistas = new Set(progresso.vistas[aulaId] ?? []);
    let disponiveis = banco.filter((q) => !vistas.has(q.id));
    let ciclo = false;
    if (disponiveis.length < POR_TENTATIVA) {
      // Banco esgotado: começa um novo ciclo, sem repetir dentro dele.
      progresso.vistas[aulaId] = [];
      salvarProgresso(progresso);
      disponiveis = banco;
      ciclo = vistas.size > 0;
    }
    return {
      questoes: embaralhar(disponiveis).slice(0, POR_TENTATIVA),
      novoCiclo: ciclo,
    };
  }, [aulaId, banco]);

  const [sorteio, setSorteio] = useState(selecionar);
  const questoes = sorteio.questoes;
  const novoCiclo = sorteio.novoCiclo;

  const sortear = useCallback(() => {
    setSorteio(selecionar());
    setSelected(Array(POR_TENTATIVA).fill(null));
    registrado.current = "";
  }, [selecionar]);

  const answered = selected.filter((s) => s !== null).length;
  const score = selected.reduce<number>(
    (acc, s, i) => acc + (s === questoes[i].answer ? 1 : 0),
    0,
  );
  const finished = answered === questoes.length;
  const proxima = proximaAula(aulaId);

  useEffect(() => {
    if (!finished || !questoes) return;
    const chave = questoes.map((q) => q.id).join(",");
    if (registrado.current === chave) return;
    registrado.current = chave;
    registrarResultado(
      aulaId,
      score,
      questoes.map((q) => q.id),
      questoes.filter((q, i) => selected[i] !== q.answer).map((q) => q.id),
    );
  }, [finished, questoes, score, aulaId, selected]);

  return (
    <div>
      <p aria-live="polite" className="font-medium text-texto">
        Progresso: {answered} de {questoes.length} respondidas
        {finished ? ` · Resultado: ${score}/${questoes.length}` : ""}
      </p>
      <p className="mt-1 text-sm text-texto-secundario">
        Questões que você ainda não viu. Com {NOTA_MINIMA} ou mais acertos
        (80%), a próxima aula é desbloqueada.
        {novoCiclo
          ? " Você já viu todo o banco desta aula, então um novo ciclo começou."
          : ""}
      </p>
      <div
        className="mt-3 h-3 overflow-hidden rounded-full bg-borda"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-primaria transition-all"
          style={{ width: `${(answered / questoes.length) * 100}%` }}
        />
      </div>

      <ol className="mt-10 space-y-8">
        {questoes.map((q, qi) => {
          const choice = selected[qi];
          const correct = choice === q.answer;
          return (
            <li
              key={q.id}
              className="rounded-2xl border border-borda bg-superficie p-6"
            >
              <fieldset>
                <legend className="text-lg font-bold text-texto">
                  {qi + 1}. {q.prompt}
                </legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {q.options.map((option, oi) => {
                    const isChoice = choice === oi;
                    const state =
                      choice === null
                        ? ""
                        : oi === q.answer
                          ? "border-sucesso bg-sucesso/10"
                          : isChoice
                            ? "border-erro bg-erro/10"
                            : "";
                    return (
                      <label
                        key={option}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-borda px-4 py-3 text-texto transition-colors hover:border-primaria ${state}`}
                      >
                        <input
                          type="radio"
                          name={`questao-${qi}`}
                          checked={isChoice}
                          onChange={() =>
                            setSelected((prev) =>
                              prev.map((s, i) => (i === qi ? oi : s)),
                            )
                          }
                          className="h-5 w-5 accent-[#4f46e5]"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {choice !== null && (
                <p
                  aria-live="polite"
                  className={`mt-4 rounded-xl px-4 py-3 leading-relaxed ${correct ? "bg-sucesso/10 text-texto" : "bg-erro/10 text-texto"}`}
                >
                  <strong>
                    {correct ? "✓ Correto! " : "✗ Não foi dessa vez. "}
                  </strong>
                  {q.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {finished && (
        <div className="anim-fade-up mt-10 rounded-2xl bg-profundo p-6 text-center text-texto-claro sm:p-8">
          <p className="text-2xl font-bold">
            Você fez {score} de {questoes.length}
          </p>
          <p className="mt-2 text-texto-claro-secundario">
            {score >= NOTA_MINIMA
              ? proxima
                ? `Parabéns! Você atingiu 80% e desbloqueou a próxima aula: ${proxima.titulo}.`
                : "Parabéns! Você atingiu 80% e concluiu a trilha."
              : `Faltou pouco: são necessários ${NOTA_MINIMA} acertos para desbloquear a próxima aula. Tente de novo com questões novas.`}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            {score >= NOTA_MINIMA && proxima && (
              <Link
                href={proxima.href}
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
              >
                Ir para {proxima.titulo} →
              </Link>
            )}
            <button
              type="button"
              onClick={sortear}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-texto-claro-secundario/50 px-6 font-medium text-texto-claro transition-colors hover:border-ciano hover:text-ciano"
            >
              Nova tentativa com questões novas
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
