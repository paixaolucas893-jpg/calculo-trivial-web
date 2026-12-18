"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SIMBOLOS = [
  { texto: "∫", classe: "right-[4%] top-[12%] text-7xl", atraso: "0s" },
  { texto: "π", classe: "left-[3%] top-[38%] text-5xl", atraso: "1.2s" },
  { texto: "√x", classe: "right-[7%] top-[58%] text-4xl", atraso: "2s" },
  { texto: "∞", classe: "left-[6%] top-[76%] text-6xl", atraso: "0.6s" },
  { texto: "Σ", classe: "right-[16%] top-[86%] text-5xl", atraso: "1.6s" },
];

export default function EfeitosGlobais() {
  const [progresso, setProgresso] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const atualizar = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgresso(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const alvos = document.querySelectorAll("main section, main article > div");
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("revelado");
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    alvos.forEach((alvo) => {
      alvo.classList.add("revelar");
      observer.observe(alvo);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-1 bg-destaque transition-[width] duration-150"
        style={{ width: `${progresso}%` }}
      />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {SIMBOLOS.map((s) => (
          <span
            key={s.texto}
            className={`anim-float absolute select-none font-bold text-primaria/25 ${s.classe}`}
            style={{ animationDelay: s.atraso }}
          >
            {s.texto}
          </span>
        ))}
      </div>
    </>
  );
}
