"use client";

import { useState } from "react";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  { prompt: "∫ x² dx é igual a…", options: ["2x + C", "x³/3 + C", "x³ + C", "x/3 + C"], answer: 1, explanation: "Expoente aumenta 1 e divide por ele: x³/3 + C." },
  { prompt: "∫ x³ dx é igual a…", options: ["3x² + C", "x⁴ + C", "x⁴/4 + C", "x²/2 + C"], answer: 2, explanation: "Regra da potência ao contrário: x⁴/4 + C." },
  { prompt: "O + C na integral indefinida existe porque…", options: ["É enfeite", "Constantes somem ao derivar", "Toda função tem constante", "O limite exige"], answer: 1, explanation: "Qualquer constante derivada vira zero, então a antiderivada é uma família." },
  { prompt: "∫ de 0 a 2 de x² dx vale…", options: ["2", "4", "8/3", "8"], answer: 2, explanation: "F(x) = x³/3; F(2) − F(0) = 8/3." },
  { prompt: "A integral definida representa, geometricamente…", options: ["A inclinação da tangente", "A área sob a curva", "O comprimento da curva", "O ponto máximo"], answer: 1, explanation: "É a soma das fatias: a área entre a curva e o eixo x." },
  { prompt: "∫ de 0 a 1 de 2x dx vale…", options: ["2", "1", "1/2", "0"], answer: 1, explanation: "Antiderivada x²; F(1) − F(0) = 1. É a área do triângulo de base 1 e altura 2." },
  { prompt: "Qual função tem derivada 3x²?", options: ["6x + C", "x³ + C", "3x³ + C", "x² + C"], answer: 1, explanation: "Derivando x³ + C, volta 3x²." },
  { prompt: "Pelo Teorema Fundamental, ∫ de a até b de f(x) dx é…", options: ["F(a) − F(b)", "F(b) − F(a)", "F(b) + F(a)", "f(b) − f(a)"], answer: 1, explanation: "Antiderivada no limite superior menos no inferior." },
  { prompt: "∫ 5 dx é igual a…", options: ["5 + C", "5x + C", "0", "x⁵ + C"], answer: 1, explanation: "A antiderivada da constante 5 é 5x + C." },
  { prompt: "Derivada e integral são…", options: ["A mesma coisa", "Operações inversas", "Sem relação", "Só para polinômios"], answer: 1, explanation: "Uma desfaz a outra, a menos da constante: é o coração do Teorema Fundamental." },
];

export default function AtividadesIntegrais() {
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
            {score === questions.length ? "Perfeito! Você dominou antiderivada e Teorema Fundamental." : score >= 7 ? "Muito bem! Revise as explicações das que errou." : "Bom começo — volte à aula e tente de novo."}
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
