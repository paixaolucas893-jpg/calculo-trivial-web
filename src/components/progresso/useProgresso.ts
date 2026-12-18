"use client";

import { useSyncExternalStore } from "react";
import { lerProgresso, type Progresso } from "@/lib/trilha";

function assinar(callback: () => void) {
  window.addEventListener("progresso-atualizado", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("progresso-atualizado", callback);
    window.removeEventListener("storage", callback);
  };
}

let cache: { bruto: string | null; progresso: Progresso } | null = null;

function ler(): Progresso {
  const bruto = window.localStorage.getItem("calculo-trivial-progresso-v1");
  if (!cache || cache.bruto !== bruto) {
    cache = { bruto, progresso: lerProgresso() };
  }
  return cache.progresso;
}

const VAZIO: Progresso = { melhores: {}, vistas: {}, erros: {} };

export function useProgresso(): Progresso {
  return useSyncExternalStore(assinar, ler, () => null) ?? VAZIO;
}

export function useProgressoCarregado(): boolean {
  return useSyncExternalStore(
    assinar,
    () => true,
    () => false,
  );
}
