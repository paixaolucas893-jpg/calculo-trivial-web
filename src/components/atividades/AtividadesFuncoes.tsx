"use client";

import { useState } from "react";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  { prompt: "Se f(x) = 2x + 1, quanto é f(4)?", options: ["7", "8", "9", "10"], answer: 2, explanation: "Troque x por 4: f(4) = 2 · 4 + 1 = 9." },
  { prompt: "Se g(x) = x² − 3, quanto é g(−2)?", options: ["−7", "1", "−1", "7"], answer: 1, explanation: "g(−2) = (−2)² − 3 = 4 − 3 = 1. O quadrado torna o resultado positivo." },
  { prompt: "Na notação f(5) = 12, o que o número 5 representa?", options: ["A saída", "A entrada (valor de x)", "O nome da função", "O resultado"], answer: 1, explanation: "O número entre parênteses é a entrada; 12 é a saída." },
  { prompt: "Uma tabela mostra x = 0 → 3, x = 1 → 5, x = 2 → 7. Qual regra combina?", options: ["f(x) = x + 3", "f(x) = 2x + 3", "f(x) = 3x", "f(x) = 2x"], answer: 1, explanation: "Cada aumento de 1 em x aumenta 2 na saída, e f(0) = 3: f(x) = 2x + 3." },
  { prompt: "Se h(x) = 5 − x, quanto é h(5)?", options: ["10", "5", "0", "−5"], answer: 2, explanation: "h(5) = 5 − 5 = 0." },
  { prompt: "Qual frase descreve uma função?", options: ["Cada entrada pode ter várias saídas", "Cada entrada tem exatamente uma saída", "Entradas e saídas são sempre iguais", "Só existe para números positivos"], answer: 1, explanation: "É a definição: uma entrada, uma única saída." },
  { prompt: "Uma corrida custa C(d) = 6 + 2,5d. Quanto custam 10 km?", options: ["R$ 25,00", "R$ 31,00", "R$ 60,00", "R$ 16,00"], answer: 1, explanation: "C(10) = 6 + 2,5 · 10 = 6 + 25 = R$ 31,00." },
  { prompt: "Se f(x) = 3x, para qual x temos f(x) = 18?", options: ["x = 3", "x = 6", "x = 9", "x = 54"], answer: 1, explanation: "3x = 18, logo x = 18 ÷ 3 = 6." },
  { prompt: "No gráfico de f(x) = 2x + 1, quando x aumenta 1, f(x) aumenta…", options: ["1", "2", "3", "Não muda"], answer: 1, explanation: "O coeficiente de x é 2: é quanto a saída cresce a cada passo." },
  { prompt: "O domínio de uma função é…", options: ["O conjunto das saídas", "O conjunto das entradas possíveis", "O gráfico inteiro", "O maior valor de f(x)"], answer: 1, explanation: "Domínio = entradas possíveis; imagem = saídas que aparecem." },
];

export default function AtividadesFuncoes() {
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
            {score === questions.length ? "Perfeito! Você dominou a ideia de função." : score >= 7 ? "Muito bem! Revise as explicações das que errou." : "Bom começo — volte à aula e tente de novo."}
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
