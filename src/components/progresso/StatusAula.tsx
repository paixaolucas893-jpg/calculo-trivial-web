"use client";

import {
  estaDesbloqueada,
  NOTA_MINIMA,
  type AulaId,
} from "@/lib/trilha";
import { useProgresso, useProgressoCarregado } from "./useProgresso";

export default function StatusAula({ aulaId }: { aulaId: AulaId }) {
  const progresso = useProgresso();
  const carregado = useProgressoCarregado();
  const estado = {
    desbloqueada: estaDesbloqueada(aulaId, progresso),
    melhor: progresso.melhores[aulaId] ?? 0,
  };

  if (!carregado) return null;

  if (!estado.desbloqueada) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-fundo px-3 py-1 text-sm font-medium text-texto-secundario">
        🔒 Bloqueada — conclua a aula anterior com 80%
      </span>
    );
  }

  if (estado.melhor >= NOTA_MINIMA) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-sucesso/10 px-3 py-1 text-sm font-medium text-sucesso">
        ✓ Concluída · melhor resultado {estado.melhor}/10
      </span>
    );
  }

  if (estado.melhor > 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-primaria/10 px-3 py-1 text-sm font-medium text-primaria">
        Em andamento · melhor resultado {estado.melhor}/10
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primaria/10 px-3 py-1 text-sm font-medium text-primaria">
      Desbloqueada
    </span>
  );
}
