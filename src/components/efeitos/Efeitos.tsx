"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

function useMenosMovimento() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

const FORMULAS = [
  "lim (x→1) (x²−1)/(x−1) = 2",
  "f(x) = x²  →  f′(x) = 2x",
  "∫ x² dx = x³/3 + C",
  "log₂ 8 = 3  porque  2³ = 8",
];

export function FormulaDigitando() {
  const menosMovimento = useMenosMovimento();
  const [texto, setTexto] = useState("");
  useEffect(() => {
    if (menosMovimento) return;
    let formula = 0;
    let letra = 0;
    let apagando = false;
    let timer: ReturnType<typeof setTimeout>;
    const passo = () => {
      const atual = FORMULAS[formula];
      if (!apagando) {
        letra += 1;
        setTexto(atual.slice(0, letra));
        if (letra === atual.length) {
          apagando = true;
          timer = setTimeout(passo, 2200);
          return;
        }
        timer = setTimeout(passo, 55);
      } else {
        letra -= 1;
        setTexto(atual.slice(0, letra));
        if (letra === 0) {
          apagando = false;
          formula = (formula + 1) % FORMULAS.length;
          timer = setTimeout(passo, 350);
          return;
        }
        timer = setTimeout(passo, 25);
      }
    };
    timer = setTimeout(passo, 400);
    return () => clearTimeout(timer);
  }, [menosMovimento]);
  return (
    <p
      aria-hidden="true"
      className="mt-8 min-h-7 font-mono text-base text-ciano sm:text-lg"
    >
      {menosMovimento ? FORMULAS[0] : texto}
      {!menosMovimento && <span className="anim-blink">▌</span>}
    </p>
  );
}

function Contador({ alvo, sufixo = "" }: { alvo: number; sufixo?: string }) {
  const menosMovimento = useMenosMovimento();
  const [valor, setValor] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (menosMovimento) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const inicio = performance.now();
        const duracao = 1400;
        const animar = (agora: number) => {
          const progresso = Math.min((agora - inicio) / duracao, 1);
          setValor(Math.round(alvo * (1 - Math.pow(1 - progresso, 3))));
          if (progresso < 1) requestAnimationFrame(animar);
        };
        requestAnimationFrame(animar);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [alvo, menosMovimento]);
  return (
    <span ref={ref}>
      {menosMovimento ? alvo : valor}
      {sufixo}
    </span>
  );
}

export function Contadores() {
  const itens = [
    { alvo: 10, sufixo: "", rotulo: "aulas na trilha" },
    { alvo: 300, sufixo: "", rotulo: "questões no banco" },
    { alvo: 80, sufixo: "%", rotulo: "pra desbloquear a próxima" },
  ];
  return (
    <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
      {itens.map((item) => (
        <div key={item.rotulo}>
          <dt className="order-2 text-sm text-texto-claro-secundario">
            {item.rotulo}
          </dt>
          <dd className="text-3xl font-bold text-texto-claro">
            <Contador alvo={item.alvo} sufixo={item.sufixo} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Revelar({
  children,
  atraso = 0,
}: {
  children: ReactNode;
  atraso?: number;
}) {
  const menosMovimento = useMenosMovimento();
  const [visivel, setVisivel] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (menosMovimento) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisivel(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [menosMovimento]);
  return (
    <div
      ref={ref}
      className={`h-full transition-all duration-700 ${
        visivel || menosMovimento ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${atraso}ms` }}
    >
      {children}
    </div>
  );
}
