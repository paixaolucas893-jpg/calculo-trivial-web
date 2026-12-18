"use client";

import { useState } from "react";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  { prompt: "O gráfico de f(x) = ax + b é…", options: ["Uma parábola", "Uma reta", "Um círculo", "Uma hipérbole"], answer: 1, explanation: "Função afim desenha uma reta; a é a inclinação e b o intercepto." },
  { prompt: "Em f(x) = 3x + 2, a inclinação da reta é…", options: ["2", "3", "5", "1"], answer: 1, explanation: "O coeficiente de x: a cada passo em x, a saída sobe 3." },
  { prompt: "Em f(x) = 3x + 2, onde a reta cruza o eixo y?", options: ["Em 3", "Em 2", "Em 0", "Em −2/3"], answer: 1, explanation: "f(0) = 2: o termo b é o intercepto." },
  { prompt: "Se a < 0 na função afim, a reta…", options: ["Sobe", "Desce", "É horizontal", "É vertical"], answer: 1, explanation: "Inclinação negativa: conforme x cresce, f(x) diminui." },
  { prompt: "O zero de f(x) = 2x + 6 é…", options: ["3", "−3", "6", "0"], answer: 1, explanation: "2x + 6 = 0 → x = −3, onde a reta cruza o eixo x." },
  { prompt: "O gráfico de f(x) = ax² + bx + c é…", options: ["Uma reta", "Uma parábola", "Uma senoide", "Um ponto"], answer: 1, explanation: "Função quadrática desenha uma parábola." },
  { prompt: "Se a > 0 na quadrática, a parábola…", options: ["Abre para baixo", "Abre para cima, com mínimo", "É uma reta", "Não tem vértice"], answer: 1, explanation: "Concavidade para cima: o vértice é o ponto mais baixo." },
  { prompt: "As raízes de x² − 5x + 6 são…", options: ["1 e 6", "2 e 3", "−2 e −3", "5 e 6"], answer: 1, explanation: "Soma 5, produto 6: 2 e 3." },
  { prompt: "O vértice de x² − 4x + 3 é…", options: ["(1, 0)", "(2, −1)", "(3, 0)", "(0, 3)"], answer: 1, explanation: "No meio das raízes 1 e 3: x = 2, e f(2) = −1." },
  { prompt: "As raízes de uma quadrática são onde a parábola…", options: ["Tem o vértice", "Cruza o eixo x", "Cruza o eixo y", "Muda de concavidade"], answer: 1, explanation: "Raiz é onde f(x) = 0: sobre o eixo x." },
];

export default function AtividadesAfimQuadratica() {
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
            {score === questions.length ? "Perfeito! Você dominou reta, parábola, raízes e vértice." : score >= 7 ? "Muito bem! Revise as explicações das que errou." : "Bom começo — volte à aula e tente de novo."}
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
