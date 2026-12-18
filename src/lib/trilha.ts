export type AulaId =
  | "funcoes"
  | "funcao-afim-e-quadratica"
  | "exponencial-e-logaritmo"
  | "trigonometria"
  | "limites"
  | "continuidade"
  | "derivadas"
  | "integrais"
  | "aplicacoes-da-derivada"
  | "aplicacoes-da-integral";

export const TRILHA: { id: AulaId; titulo: string; href: string }[] = [
  { id: "funcoes", titulo: "Funções", href: "/aprender/funcoes" },
  {
    id: "funcao-afim-e-quadratica",
    titulo: "Função afim e quadrática",
    href: "/aprender/funcao-afim-e-quadratica",
  },
  {
    id: "exponencial-e-logaritmo",
    titulo: "Exponencial e logaritmo",
    href: "/aprender/exponencial-e-logaritmo",
  },
  {
    id: "trigonometria",
    titulo: "Trigonometria",
    href: "/aprender/trigonometria",
  },
  { id: "limites", titulo: "Limites", href: "/aprender/limites" },
  {
    id: "continuidade",
    titulo: "Continuidade",
    href: "/aprender/continuidade",
  },
  { id: "derivadas", titulo: "Derivadas", href: "/aprender/derivadas" },
  { id: "integrais", titulo: "Integrais", href: "/aprender/integrais" },
  {
    id: "aplicacoes-da-derivada",
    titulo: "Aplicações da derivada",
    href: "/aprender/aplicacoes-da-derivada",
  },
  {
    id: "aplicacoes-da-integral",
    titulo: "Aplicações da integral",
    href: "/aprender/aplicacoes-da-integral",
  },
];

export const NOTA_MINIMA = 8; // 80% de 10 questões
const CHAVE = "calculo-trivial-progresso-v1";

export type Progresso = {
  melhores: Partial<Record<AulaId, number>>;
  vistas: Partial<Record<AulaId, string[]>>;
  erros: Partial<Record<AulaId, string[]>>;
};

export function lerProgresso(): Progresso {
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    if (!bruto) return { melhores: {}, vistas: {}, erros: {} };
    const dados = JSON.parse(bruto) as Progresso;
    return {
      melhores: dados.melhores ?? {},
      vistas: dados.vistas ?? {},
      erros: dados.erros ?? {},
    };
  } catch {
    return { melhores: {}, vistas: {}, erros: {} };
  }
}

export function salvarProgresso(progresso: Progresso) {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(progresso));
    window.dispatchEvent(new Event("progresso-atualizado"));
  } catch {
    // Navegador sem armazenamento disponível: o site continua utilizável.
  }
}

export function aulaAnterior(id: AulaId) {
  const indice = TRILHA.findIndex((aula) => aula.id === id);
  return indice > 0 ? TRILHA[indice - 1] : null;
}

export function proximaAula(id: AulaId) {
  const indice = TRILHA.findIndex((aula) => aula.id === id);
  return indice >= 0 && indice < TRILHA.length - 1
    ? TRILHA[indice + 1]
    : null;
}

export function estaDesbloqueada(id: AulaId, progresso: Progresso) {
  const anterior = aulaAnterior(id);
  if (!anterior) return true;
  return (progresso.melhores[anterior.id] ?? 0) >= NOTA_MINIMA;
}

export function registrarResultado(
  id: AulaId,
  acertos: number,
  questoesVistas: string[],
  questoesErradas: string[] = [],
) {
  const progresso = lerProgresso();
  progresso.melhores[id] = Math.max(progresso.melhores[id] ?? 0, acertos);
  const vistas = new Set(progresso.vistas[id] ?? []);
  questoesVistas.forEach((questao) => vistas.add(questao));
  progresso.vistas[id] = [...vistas];
  const erros = new Set(progresso.erros[id] ?? []);
  questoesErradas.forEach((questao) => erros.add(questao));
  progresso.erros[id] = [...erros];
  salvarProgresso(progresso);
  return progresso;
}

export function removerErro(id: AulaId, questaoId: string) {
  const progresso = lerProgresso();
  progresso.erros[id] = (progresso.erros[id] ?? []).filter(
    (questao) => questao !== questaoId,
  );
  salvarProgresso(progresso);
  return progresso;
}

export function totalErros(progresso: Progresso) {
  return TRILHA.reduce(
    (acc, aula) => acc + (progresso.erros[aula.id]?.length ?? 0),
    0,
  );
}