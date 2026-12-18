"use client";

import { useState } from "react";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  { prompt: "Quanto é lim (x → 2) de 3x + 1?", options: ["5", "6", "7", "Não existe"], answer: 2, explanation: "Substituição direta: 3 · 2 + 1 = 7." },
  { prompt: "O limite de f(x) quando x → 1 fala do comportamento…", options: ["Exatamente em x = 1", "Perto de x = 1", "Longe de x = 1", "Só para x maior que 1"], answer: 1, explanation: "Limite é aproximação: importa o que acontece perto do ponto, não no ponto." },
  { prompt: "Quanto é lim (x → 1) de (x² − 1)/(x − 1)?", options: ["0", "1", "2", "Não existe"], answer: 2, explanation: "Fatorando: (x − 1)(x + 1)/(x − 1) = x + 1, que tende a 2." },
  { prompt: "Se os limites laterais em um ponto são diferentes, o limite…", options: ["É a média dos dois", "É o maior deles", "Não existe", "É zero"], answer: 2, explanation: "Regra de ouro: os dois lados precisam concordar para o limite existir." },
  { prompt: "Quanto é lim (x → 3) de (x² − 9)/(x − 3)?", options: ["3", "6", "9", "0"], answer: 1, explanation: "x² − 9 = (x − 3)(x + 3); cancelando, sobra x + 3 → 6." },
  { prompt: "Uma função não existe em x = 1, mas se aproxima de 2 dos dois lados. O limite em x = 1 é…", options: ["Não existe", "1", "2", "Infinito"], answer: 2, explanation: "O buraco no ponto não atrapalha: o limite é para onde ela está indo, 2." },
  { prompt: "Quanto é lim (x → 0) de (5x)/x?", options: ["0", "1", "5", "Não existe"], answer: 2, explanation: "Para x perto de 0 (mas não 0), 5x/x = 5. O limite é 5." },
  { prompt: "Quanto é lim (x → 4) de x² − 2x?", options: ["8", "12", "16", "4"], answer: 0, explanation: "Substituição direta: 16 − 8 = 8." },
  { prompt: "Na notação lim (x → 1) f(x) = 2, o número 2 é…", options: ["O valor de x", "O valor para onde f(x) se aproxima", "O nome da função", "f(1), sempre"], answer: 1, explanation: "2 é o destino da aproximação — pode ser diferente de f(1), ou f(1) pode nem existir." },
  { prompt: "Quanto é lim (x → 2) de (x² − 4)/(x − 2)?", options: ["2", "4", "0", "Não existe"], answer: 1, explanation: "x² − 4 = (x − 2)(x + 2); cancelando, sobra x + 2 → 4." },
];

export default function AtividadesLimites() {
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
            {score === questions.length ? "Perfeito! Você entrou no cálculo de verdade." : score >= 7 ? "Muito bem! Revise as explicações das que errou." : "Bom começo — volte à aula e tente de novo."}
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
