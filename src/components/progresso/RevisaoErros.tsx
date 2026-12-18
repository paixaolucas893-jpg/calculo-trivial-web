"use client";

import Link from "next/link";
import { useState } from "react";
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
import { removerErro, TRILHA, type AulaId } from "@/lib/trilha";
import { useProgresso, useProgressoCarregado } from "./useProgresso";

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

export default function RevisaoErros() {
  const progresso = useProgresso();
  const carregado = useProgressoCarregado();
  const [respostas, setRespostas] = useState<Record<string, number>>({});

  if (!carregado) {
    return <p className="text-texto-secundario">Carregando seu progresso…</p>;
  }

  const itens = TRILHA.flatMap((aula) =>
    (progresso.erros[aula.id] ?? [])
      .map((id) => BANCOS[aula.id].find((q) => q.id === id))
      .filter((q): q is Questao => Boolean(q))
      .map((questao) => ({ aula, questao })),
  );

  if (itens.length === 0) {
    return (
      <div className="rounded-2xl border border-borda bg-superficie p-6">
        <p className="text-lg font-bold text-texto">
          Nenhum erro pendente por aqui.
        </p>
        <p className="mt-2 leading-relaxed text-texto-secundario">
          Quando você errar uma questão nas atividades, ela entra neste
          caderno para você revisar depois. Acerte na revisão e ela sai da
          lista.
        </p>
        <Link
          href="/aprender"
          className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
        >
          Voltar para a trilha
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p aria-live="polite" className="font-medium text-texto">
        {itens.length} {itens.length === 1 ? "questão" : "questões"} para
        revisar
      </p>
      <ol className="mt-8 space-y-8">
        {itens.map(({ aula, questao }, indice) => {
          const escolha = respostas[questao.id];
          const acertou = escolha === questao.answer;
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
                  {questao.options.map((opcao, oi) => {
                    const estado =
                      escolha === undefined
                        ? ""
                        : oi === questao.answer
                          ? "border-sucesso bg-sucesso/10"
                          : escolha === oi
                            ? "border-erro bg-erro/10"
                            : "";
                    return (
                      <label
                        key={opcao}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-borda px-4 py-3 text-texto transition-colors hover:border-primaria ${estado}`}
                      >
                        <input
                          type="radio"
                          name={`revisao-${questao.id}`}
                          checked={escolha === oi}
                          onChange={() => {
                            setRespostas((prev) => ({
                              ...prev,
                              [questao.id]: oi,
                            }));
                            if (oi === questao.answer) {
                              window.setTimeout(
                                () => removerErro(aula.id, questao.id),
                                1200,
                              );
                            }
                          }}
                          className="h-5 w-5 accent-[#4f46e5]"
                        />
                        {opcao}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {escolha !== undefined && (
                <p
                  aria-live="polite"
                  className={`mt-4 rounded-xl px-4 py-3 leading-relaxed text-texto ${acertou ? "bg-sucesso/10" : "bg-erro/10"}`}
                >
                  <strong>
                    {acertou
                      ? "✓ Correto! Saiu do caderno de erros. "
                      : "✗ Ainda não. Ela continua no caderno. "}
                  </strong>
                  {questao.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
