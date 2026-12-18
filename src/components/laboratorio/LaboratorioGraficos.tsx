"use client";

import { useMemo, useState } from "react";

type Tipo = "afim" | "quadratica" | "exponencial" | "seno";

const TIPOS: { id: Tipo; rotulo: string }[] = [
  { id: "afim", rotulo: "Afim" },
  { id: "quadratica", rotulo: "Quadrática" },
  { id: "exponencial", rotulo: "Exponencial" },
  { id: "seno", rotulo: "Seno" },
];

const MIN = -6;
const MAX = 6;
const TAM = 560;
const ESCALA = TAM / (MAX - MIN);

function px(x: number) {
  return (x - MIN) * ESCALA;
}
function py(y: number) {
  return TAM - (y - MIN) * ESCALA;
}
function fmt(n: number) {
  return Number(n.toFixed(2)).toString().replace(".", ",").replace("-", "−");
}

export default function LaboratorioGraficos() {
  const [tipo, setTipo] = useState<Tipo>("quadratica");
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);
  const [xPonto, setXPonto] = useState(1);
  const [mostrarTangente, setMostrarTangente] = useState(true);

  const f = useMemo(() => {
    switch (tipo) {
      case "afim":
        return (x: number) => a * x + b;
      case "quadratica":
        return (x: number) => a * x * x + b * x + c;
      case "exponencial":
        return (x: number) => a * Math.pow(2, x) + c;
      case "seno":
        return (x: number) => a * Math.sin(b * x) + c;
    }
  }, [tipo, a, b, c]);

  const derivada = useMemo(() => {
    switch (tipo) {
      case "afim":
        return () => a;
      case "quadratica":
        return (x: number) => 2 * a * x + b;
      case "exponencial":
        return (x: number) => a * Math.pow(2, x) * Math.LN2;
      case "seno":
        return (x: number) => a * b * Math.cos(b * x);
    }
  }, [tipo, a, b]);

  const caminho = useMemo(() => {
    const pontos: string[] = [];
    for (let x = MIN; x <= MAX; x += 0.05) {
      const y = f(x);
      if (y < MIN - 2 || y > MAX + 2) continue;
      pontos.push(`${pontos.length === 0 ? "M" : "L"}${px(x).toFixed(1)},${py(y).toFixed(1)}`);
    }
    return pontos.join(" ");
  }, [f]);

  const yPonto = f(xPonto);
  const inclinacao = derivada(xPonto);
  const equacao =
    tipo === "afim"
      ? `f(x) = ${fmt(a)}x ${b >= 0 ? "+" : "−"} ${fmt(Math.abs(b))}`
      : tipo === "quadratica"
        ? `f(x) = ${fmt(a)}x² ${b >= 0 ? "+" : "−"} ${fmt(Math.abs(b))}x ${c >= 0 ? "+" : "−"} ${fmt(Math.abs(c))}`
        : tipo === "exponencial"
          ? `f(x) = ${fmt(a)} · 2^x ${c >= 0 ? "+" : "−"} ${fmt(Math.abs(c))}`
          : `f(x) = ${fmt(a)} · sen(${fmt(b)}x) ${c >= 0 ? "+" : "−"} ${fmt(Math.abs(c))}`;

  const leitura =
    tipo === "afim"
      ? a > 0
        ? "Reta subindo: a inclinação é positiva."
        : a < 0
          ? "Reta descendo: a inclinação é negativa."
          : "Reta horizontal: função constante."
      : tipo === "quadratica"
        ? a > 0
          ? "Parábola abrindo para cima: tem ponto mínimo no vértice."
          : a < 0
            ? "Parábola abrindo para baixo: tem ponto máximo no vértice."
            : "Com a = 0, vira uma reta."
        : tipo === "exponencial"
          ? "Cresce cada vez mais rápido: é a cara da exponencial."
          : "Onda que se repete: amplitude e frequência nos controles.";

  const vertice =
    tipo === "quadratica" && a !== 0
      ? { x: -b / (2 * a), y: f(-b / (2 * a)) }
      : null;

  const controle = (
    rotulo: string,
    valor: number,
    set: (n: number) => void,
    min: number,
    max: number,
    passo = 0.5,
  ) => (
    <label className="block">
      <span className="flex justify-between font-medium text-texto">
        {rotulo} <span className="text-primaria">{fmt(valor)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-2 w-full accent-[#2563eb]"
        aria-label={rotulo}
      />
    </label>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-2xl border border-borda bg-superficie p-4 sm:p-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tipo de função">
          {TIPOS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tipo === t.id}
              onClick={() => setTipo(t.id)}
              className={`min-h-11 rounded-xl px-4 font-medium transition-colors ${
                tipo === t.id
                  ? "bg-primaria text-white"
                  : "border border-borda text-texto hover:border-primaria"
              }`}
            >
              {t.rotulo}
            </button>
          ))}
        </div>
        <p className="mt-5 text-xl font-bold text-texto" aria-live="polite">
          {equacao}
        </p>
        <svg
          viewBox={`0 0 ${TAM} ${TAM}`}
          className="mt-4 w-full"
          role="img"
          aria-label={`Gráfico de ${equacao}. ${leitura} No ponto x igual a ${fmt(xPonto)}, f(x) vale ${fmt(yPonto)} e a inclinação da tangente é ${fmt(inclinacao)}.`}
        >
          {Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i).map((v) => (
            <g key={v}>
              <line x1={px(v)} y1={0} x2={px(v)} y2={TAM} stroke="#d9e2ec" strokeWidth={v === 0 ? 2 : 1} />
              <line x1={0} y1={py(v)} x2={TAM} y2={py(v)} stroke="#d9e2ec" strokeWidth={v === 0 ? 2 : 1} />
            </g>
          ))}
          <path d={caminho} fill="none" stroke="#2563eb" strokeWidth={3.5} strokeLinecap="round" />
          {mostrarTangente && (
            <line
              x1={px(xPonto - 1.6)}
              y1={py(yPonto - inclinacao * 1.6)}
              x2={px(xPonto + 1.6)}
              y2={py(yPonto + inclinacao * 1.6)}
              stroke="#06b6d4"
              strokeWidth={2.5}
              strokeDasharray="7 5"
            />
          )}
          {vertice && vertice.y >= MIN && vertice.y <= MAX && (
            <circle cx={px(vertice.x)} cy={py(vertice.y)} r={6} fill="#027a48" />
          )}
          <circle cx={px(xPonto)} cy={py(yPonto)} r={7} fill="#b42318" stroke="#fff" strokeWidth={2} />
        </svg>
        <p className="mt-3 leading-relaxed text-texto-secundario">{leitura}</p>
      </div>

      <div className="space-y-6 rounded-2xl border border-borda bg-superficie p-6">
        <h2 className="text-xl font-bold text-texto">Controles</h2>
        {controle("a", a, setA, -3, 3)}
        {tipo !== "exponencial" && controle("b", b, setB, -4, 4)}
        {tipo !== "afim" && controle("c", c, setC, -4, 4)}
        <hr className="border-borda" />
        {controle("Ponto x", xPonto, setXPonto, -5, 5, 0.25)}
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium text-texto">
          <input
            type="checkbox"
            checked={mostrarTangente}
            onChange={(e) => setMostrarTangente(e.target.checked)}
            className="h-5 w-5 accent-[#2563eb]"
          />
          Mostrar reta tangente (derivada)
        </label>
        <div className="rounded-xl bg-profundo p-5 text-texto-claro" aria-live="polite">
          <p>
            f({fmt(xPonto)}) = <strong>{fmt(yPonto)}</strong>
          </p>
          <p className="mt-2">
            Inclinação da tangente: <strong>{fmt(inclinacao)}</strong>
          </p>
          {vertice && (
            <p className="mt-2">
              Vértice:{" "}
              <strong>
                ({fmt(vertice.x)}, {fmt(vertice.y)})
              </strong>
            </p>
          )}
          <p className="mt-3 text-sm text-texto-claro-secundario">
            A tangente tracejada mostra a derivada no ponto: é a velocidade
            da mudança da Aula 4, ao vivo.
          </p>
        </div>
      </div>
    </div>
  );
}
