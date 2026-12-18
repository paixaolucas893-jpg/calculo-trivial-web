import Link from "next/link";
import { TRILHA, type AulaId } from "@/lib/trilha";
import StatusAula from "@/components/progresso/StatusAula";

export default function BarraLateral({ atual }: { atual: AulaId }) {
  return (
    <aside className="hidden lg:block" aria-label="Trilha de aulas">
      <div className="sticky top-24 space-y-6">
        <nav className="rounded-2xl border border-borda bg-superficie p-5 shadow-sm" aria-label="Aulas da trilha">
          <p className="font-medium uppercase tracking-[0.18em] text-primaria">A trilha</p>
          <ol className="mt-4 space-y-1">
            {TRILHA.map((aula, i) => (
              <li key={aula.id}>
                <Link href={aula.href} aria-current={aula.id === atual ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-fundo ${aula.id === atual ? "bg-fundo font-bold text-primaria" : "text-texto"}`}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primaria text-sm font-bold text-white">{i + 1}</span>
                  {aula.titulo}
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-4 border-t border-borda pt-4">
            <StatusAula aulaId={atual} />
          </div>
        </nav>
        <div className="rounded-2xl bg-profundo p-5 text-texto-claro shadow-sm">
          <p className="text-2xl font-bold text-destaque">∫ π √x ∞</p>
          <p className="mt-2 leading-relaxed text-texto-claro-secundario">Mexa nos coeficientes e veja a curva mudar ao vivo no laboratório.</p>
          <Link href="/aprender/laboratorio" className="mt-3 inline-flex min-h-12 items-center font-medium text-ciano underline-offset-4 hover:underline">Abrir o laboratório →</Link>
        </div>
      </div>
    </aside>
  );
}
