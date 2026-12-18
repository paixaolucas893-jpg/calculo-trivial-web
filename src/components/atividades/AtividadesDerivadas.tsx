"use client";

import { useState } from "react";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  { prompt: "A derivada de f(x) = x² é…", options: ["x", "2x", "x²/2", "2"], answer: 1, explanation: "Regra da potência: o 2 desce e o expoente vira 1: 2x." },
  { prompt: "A derivada de f(x) = x³ é…", options: ["3x²", "x²", "3x", "x⁴/4"], answer: 0, explanation: "O expoente 3 desce multiplicando e diminui 1: 3x²." },
  { prompt: "Para f(x) = x², quanto é f'(2)?", options: ["2", "4", "8", "1"], answer: 1, explanation: "f'(x) = 2x, logo f'(2) = 4 — a inclinação da tangente em x = 2." },
  { prompt: "A derivada em um ponto representa, no gráfico…", options: ["A altura da curva", "A inclinação da reta tangente", "A área sob a curva", "O domínio"], answer: 1, explanation: "É a inclinação da tangente naquele ponto." },
  { prompt: "Se a derivada é positiva em um trecho, a função está…", options: ["Decrescendo", "Crescendo", "Constante", "Descontínua"], answer: 1, explanation: "Inclinação positiva: a curva sobe conforme x avança." },
  { prompt: "A derivada de uma constante, como f(x) = 7, é…", options: ["7", "1", "0", "x"], answer: 2, explanation: "Constante não muda: taxa de variação zero." },
  { prompt: "Posição s(t) = t². A velocidade em t = 3 é…", options: ["3 m/s", "6 m/s", "9 m/s", "2 m/s"], answer: 1, explanation: "Velocidade é a derivada da posição: 2t, que em t = 3 dá 6 m/s." },
  { prompt: "A derivada de f(x) = x⁵ é…", options: ["5x⁴", "x⁴", "5x⁶", "4x⁵"], answer: 0, explanation: "Expoente desce multiplicando e diminui 1: 5x⁴." },
  { prompt: "No topo de uma curva suave, a derivada vale…", options: ["1", "Infinito", "0", "Não existe"], answer: 2, explanation: "A tangente no topo é horizontal: inclinação zero." },
  { prompt: "A definição da derivada usa…", options: ["Uma soma infinita", "Um limite de taxas médias", "Uma integral", "O teorema de Pitágoras"], answer: 1, explanation: "É o limite de [f(x+h) − f(x)]/h quando h → 0: taxas médias virando instantânea." },
];

export default function AtividadesDerivadas() {
  const [selected, setSelected] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const answered = selected.filter((s) => s !== null).length;
  const score = selected.reduce<number>((acc, s, i) => acc + (s === questions[i].answer ? 1 : 0), 0);
  const finished = answered === questions.length;

  return (
    <div>
      <p aria-live="polite" className="font-medium text-texto">
        Progresso: {answered} de {questions.length} respondidas
        {finished ? ` · Resultado: ${score}/${questions.length}` : ""}
      </p>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-borda" aria-hidden="true">
        <div className="h-full rounded-full bg-primaria transition-all" style={{ width: `${(answered / questions.length) * 100}%` }} />
      </div>

      <ol className="mt-10 space-y-8">
        {questions.map((q, qi) => {
          const choice = selected[qi];
          const correct = choice === q.answer;
          return (
            <li key={q.prompt} className="rounded-2xl border border-borda bg-superficie p-6">
              <fieldset>
                <legend className="text-lg font-bold text-texto">
                  {qi + 1}. {q.prompt}
                </legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {q.options.map((option, oi) => {
                    const isChoice = choice === oi;
                    const state = choice === null ? "" : oi === q.answer ? "border-sucesso bg-sucesso/10" : isChoice ? "border-erro bg-erro/10" : "";
                    return (
                      <label key={option} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-borda px-4 py-3 text-texto transition-colors hover:border-primaria ${state}`}>
                        <input
                          type="radio"
                          name={`questao-${qi}`}
                          checked={isChoice}
                          onChange={() => setSelected((prev) => prev.map((s, i) => (i === qi ? oi : s)))}
                          className="h-5 w-5 accent-[#2563eb]"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {choice !== null && (
                <p aria-live="polite" className={`mt-4 rounded-xl px-4 py-3 leading-relaxed ${correct ? "bg-sucesso/10 text-texto" : "bg-erro/10 text-texto"}`}>
                  <strong>{correct ? "✓ Correto! " : "✗ Não foi dessa vez. "}</strong>
                  {q.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {finished && (
        <div className="anim-fade-up mt-10 rounded-2xl bg-profundo p-6 text-center text-texto-claro sm:p-8">
          <p className="text-2xl font-bold">Você fez {score} de {questions.length}</p>
          <p className="mt-2 text-texto-claro-secundario">
            {score === questions.length ? "Perfeito! Você dominou a regra da potência." : score >= 7 ? "Muito bem! Revise as explicações das que errou." : "Bom começo — volte à aula e tente de novo."}
          </p>
          <button
            type="button"
            onClick={() => setSelected(Array(questions.length).fill(null))}
            className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Refazer atividades
          </button>
        </div>
      )}
    </div>
  );
}
