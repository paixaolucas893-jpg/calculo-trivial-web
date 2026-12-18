"use client";

import { useState } from "react";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  { prompt: "Uma função é contínua em um ponto quando…", options: ["Ela existe no ponto", "O limite existe", "As três condições valem juntas", "O gráfico é uma reta"], answer: 2, explanation: "Existe no ponto, o limite existe e os dois são iguais — as três juntas." },
  { prompt: "f(x) = x² é contínua em x = 2?", options: ["Sim", "Não, tem buraco", "Não, tem salto", "Só pela direita"], answer: 0, explanation: "f(2) = 4, o limite é 4 e são iguais. Polinômios são contínuos em tudo." },
  { prompt: "O buraco de f(x) = (x² − 1)/(x − 1) em x = 1 é uma descontinuidade…", options: ["De salto", "Infinita", "Removível", "Não é descontinuidade"], answer: 2, explanation: "Basta definir f(1) = 2 e o buraco some: removível." },
  { prompt: "Laterais diferentes em um ponto indicam descontinuidade de…", options: ["Buraco", "Salto", "Assíntota", "Nenhuma"], answer: 1, explanation: "Cada lado aponta para um valor: é o salto, e o limite não existe." },
  { prompt: "Para f(x) = (x² − 1)/(x − 1) com f(1) = k ser contínua em x = 1, k deve ser…", options: ["0", "1", "2", "Qualquer valor"], answer: 2, explanation: "O limite é 2, então f(1) precisa ser 2 para a terceira condição valer." },
  { prompt: "A função 1/x perto de x = 0 apresenta descontinuidade…", options: ["Removível", "De salto", "Infinita", "Nenhuma"], answer: 2, explanation: "Ela dispara para cima e para baixo: assíntota vertical, descontinuidade infinita." },
  { prompt: "Se f(a) existe e o limite existe, mas são diferentes, a função…", options: ["É contínua", "Não é contínua: falha a terceira condição", "É contínua só pela esquerda", "Tem assíntota"], answer: 1, explanation: "Para onde ela vai precisa ser onde ela está. Diferentes = descontínua." },
  { prompt: "Qual função é contínua em todos os pontos?", options: ["1/x", "(x² − 1)/(x − 1)", "x + 1", "Uma com salto em x = 1"], answer: 2, explanation: "x + 1 é um polinômio: sem buracos, sem saltos, sem assíntotas." },
  { prompt: "Desenhar o gráfico sem tirar o lápis do papel é a imagem de…", options: ["Limite lateral", "Continuidade", "Domínio", "Função afim"], answer: 1, explanation: "Sem buracos e sem saltos: é a ideia intuitiva de continuidade." },
  { prompt: "f se aproxima de 1 pela esquerda de x = 1 e de 3 pela direita, com f(1) = 3. Em x = 1, f é…", options: ["Contínua", "Descontínua de salto", "Descontínua removível", "Indefinida"], answer: 1, explanation: "Laterais diferentes: o limite não existe. Descontinuidade de salto." },
];

export default function AtividadesContinuidade() {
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
            {score === questions.length ? "Perfeito! Você dominou as três condições." : score >= 7 ? "Muito bem! Revise as explicações das que errou." : "Bom começo — volte à aula e tente de novo."}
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
