import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Derivadas: a velocidade da mudança",
  description:
    "Aula pública e gratuita de Derivadas: taxa de variação, reta tangente, a definição pelo limite, a regra da potência e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const exercises = [
  {
    title: "Exercício 1 — regra da potência",
    statement: "Calcule a derivada de f(x) = x³.",
    answer: (
      <>
        <p>
          Pela regra da potência, o expoente desce multiplicando e diminui 1:{" "}
          <strong>f&apos;(x) = 3x²</strong>.
        </p>
        <p className="mt-2">
          O mesmo padrão do exemplo: x² vira 2x, x³ vira 3x², x⁴ vira 4x³.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 2 — inclinação em um ponto",
    statement: "Para f(x) = x², qual é a inclinação da reta tangente em x = 2?",
    answer: (
      <>
        <p>
          A derivada é f&apos;(x) = 2x. Em x = 2: f&apos;(2) = 2 · 2 ={" "}
          <strong>4</strong>. A tangente ali sobe 4 para cada 1 que avança.
        </p>
        <p className="mt-2">
          Compare com x = 1, onde a inclinação era 2: a parábola fica cada
          vez mais inclinada — é a derivada crescendo junto.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 3 — derivada como velocidade",
    statement:
      "Um objeto se move com posição s(t) = t² metros, com t em segundos. Qual é a velocidade dele em t = 3?",
    answer: (
      <>
        <p>
          Velocidade é a derivada da posição: s&apos;(t) = 2t. Em t = 3:{" "}
          <strong>6 m/s</strong>.
        </p>
        <p className="mt-2">
          É a leitura física da derivada: a taxa instantânea com que a
          posição muda naquele instante.
        </p>
      </>
    ),
  },
];

function TangentGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico da parábola f de x igual a x ao quadrado com a reta tangente no ponto 1, 1, de inclinação 2, tocando a curva só naquele ponto"
        className="h-auto w-full"
      >
        <defs>
          <pattern
            id="grade-derivadas"
            width="45"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 45 0 L 0 0 0 40"
              fill="none"
              stroke="#d9e2ec"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="560" height="420" fill="url(#grade-derivadas)" />
        <line x1="20" y1="340" x2="540" y2="340" stroke="#475467" strokeWidth="1.5" />
        <line x1="280" y1="20" x2="280" y2="400" stroke="#475467" strokeWidth="1.5" />
        <path d="M 100 180 Q 280 500 460 180" fill="none" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" className="anim-draw" />
        <line x1="235" y1="380" x2="460" y2="180" stroke="#b42318" strokeWidth="3" strokeLinecap="round" className="anim-draw" />
        <circle cx="370" cy="300" r="7" fill="#06b6d4" stroke="#ffffff" strokeWidth="2" className="anim-pop" style={{ animationDelay: "0.9s" }} />
        <text x="520" y="330" fill="#475467" fontSize="18" fontStyle="italic">
          x
        </text>
        <text x="292" y="36" fill="#475467" fontSize="18" fontStyle="italic">
          y
        </text>
        <text x="120" y="160" fill="#4f46e5" fontSize="20" fontWeight="bold">
          f(x) = x²
        </text>
        <text x="392" y="292" fill="#b42318" fontSize="17" fontWeight="bold">
          tangente em (1, 1)
        </text>
      </svg>
      <figcaption className="mt-4 text-center text-texto-secundario">
        A derivada em x = 1 é a inclinação da reta tangente ali: f&apos;(1) =
        2. A tangente toca a parábola só naquele ponto.
      </figcaption>
    </figure>
  );
}

export default function DerivadasPage() {
  return (
    <ProtecaoAula aulaId="derivadas">
    <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Derivadas</span>
      </nav>

      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Aula 4 · Cálculo
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Derivadas: a velocidade da mudança
        </h1>

        <div className="mt-8 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula, você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Entender a derivada como taxa instantânea de variação;</li>
            <li>Enxergar a derivada como inclinação da reta tangente;</li>
            <li>Usar a regra da potência sem decorar tabela.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> as Aulas
            2 (Limites) e 3 (Continuidade).
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: quão rápido está mudando agora?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            A velocidade média de uma viagem é distância dividida pelo tempo.
            Mas o velocímetro mostra outra coisa: a velocidade{" "}
            <strong className="text-texto">naquele instante</strong>. A{" "}
            <strong className="text-texto">derivada</strong> é exatamente
            isso, para qualquer função: a taxa instantânea com que a saída
            muda quando a entrada muda um pouquinho.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            No gráfico, ela aparece como a{" "}
            <strong className="text-texto">inclinação da reta tangente</strong>{" "}
            — a reta que toca a curva naquele ponto e segue a direção dela.
            Inclinação positiva: função crescendo. Negativa: decrescendo.
            Zero: topo ou fundo da curva.
          </p>

          <div aria-hidden="true" className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-borda bg-superficie p-6 text-center">
            <span className="anim-machine-in rounded-xl bg-fundo px-4 py-3 font-bold text-texto">f(x) = x²</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">derivada</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="anim-machine-out rounded-xl bg-fundo px-4 py-3 font-bold text-texto">f&apos;(x) = 2x</span>
          </div>

          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            A definição formal usa o limite da Aula 2: f&apos;(x) é o limite
            de [f(x + h) − f(x)] / h quando h → 0 — a taxa média em intervalos
            cada vez menores, até virar instantânea. É para isso que os
            limites serviam.
          </p>
        </section>

        <section aria-labelledby="exemplo" className="mt-12">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: a derivada de x²
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Pela definição: [(x + h)² − x²] / h = [2xh + h²] / h = 2x + h.
            Fazendo h → 0, sobra <strong className="text-texto">f&apos;(x) = 2x</strong>.
            Em x = 1, a inclinação da tangente é 2; em x = 2, já é 4 — a
            parábola inclina cada vez mais.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            O padrão vira a <strong className="text-texto">regra da potência</strong>:
            a derivada de xⁿ é n · xⁿ⁻¹ — o expoente desce multiplicando e
            diminui 1. Vale para x², x³, x¹⁰ e até para expoentes negativos e
            fracionários, que você verá nas próximas aulas.
          </p>

          <TangentGraph />
        </section>

        <section aria-labelledby="exercicios" className="mt-12">
          <h2 id="exercicios" className="text-3xl font-bold tracking-tight text-texto">
            Agora é com você
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Tente resolver no papel antes de abrir o gabarito. Errar aqui é
            parte do aprendizado — o importante é entender o porquê da
            resposta.
          </p>

          <div className="mt-8 space-y-5">
            {exercises.map((exercise) => (
              <div
                key={exercise.title}
                className="rounded-2xl border border-borda bg-superficie p-6"
              >
                <h3 className="text-xl font-bold text-texto">{exercise.title}</h3>
                <p className="mt-3 leading-relaxed text-texto-secundario">
                  {exercise.statement}
                </p>
                <details className="mt-4">
                  <summary className="flex min-h-12 cursor-pointer items-center font-medium text-primaria hover:underline">
                    Ver gabarito comentado
                  </summary>
                  <div className="mt-3 rounded-xl border-l-4 border-sucesso bg-fundo p-4 leading-relaxed text-texto-secundario">
                    {exercise.answer}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="referencias" className="mt-14">
          <h2
            id="referencias"
            className="text-3xl font-bold tracking-tight text-texto"
          >
            Para aprofundar
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            As derivadas são o coração de todos os clássicos.
            Estes são os mais usados nas universidades brasileiras — procure
            na biblioteca da sua instituição:
          </p>

          <h3 className="mt-8 text-xl font-bold text-texto">
            Clássicos internacionais
          </h3>
          <ul className="mt-4 space-y-4">
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">STEWART, James.</strong>{" "}
              <cite>Cálculo</cite>, vol. 1. Tradução da 8ª edição
              norte-americana. São Paulo: Cengage, 2017. — Derivadas com a abordagem visual que virou referência nas universidades.
            </li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">
                ANTON, Howard; BIVENS, Irl; DAVIS, Stephen.
              </strong>{" "}
              <cite>Cálculo</cite>, vol. 1. 10ª ed. Porto Alegre: Bookman,
              2014. — Clareza de exposição e forte relação com aplicações.
            </li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">
                THOMAS, George B.; WEIR, Maurice D.; HASS, Joel.
              </strong>{" "}
              <cite>Cálculo</cite>, vol. 1. 12ª ed. São Paulo: Pearson, 2012.
              — Clássico mundial, rigoroso e completo.
            </li>
          </ul>

          <h3 className="mt-8 text-xl font-bold text-texto">
            Autores brasileiros
          </h3>
          <ul className="mt-4 space-y-4">
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">
                GUIDORIZZI, Hamilton Luiz.
              </strong>{" "}
              <cite>Um Curso de Cálculo</cite>, vol. 1. 6ª ed. Rio de
              Janeiro: LTC, 2018. — O clássico nacional nascido dos cursos da
              USP.
            </li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">ÁVILA, Geraldo.</strong>{" "}
              <cite>Cálculo das Funções de Uma Variável</cite>, vol. 1. 7ª
              ed. Rio de Janeiro: LTC, 2003. — Texto elegante e conceitual,
              com notas históricas ao fim de cada capítulo.
            </li>
          </ul>
        </section>

        <section aria-labelledby="atividades" className="mt-14 rounded-2xl border border-primaria/30 bg-superficie p-6 sm:p-8">
          <h2 id="atividades" className="text-2xl font-bold tracking-tight text-texto">Pratique com atividades interativas</h2>
          <p className="mt-3 leading-relaxed text-texto-secundario">Dez questões com feedback imediato e explicação de cada resposta, pra fixar a regra da potência.</p>
          <Link href="/aprender/derivadas/atividades" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover">Começar as atividades</Link>
        </section>

        <section
          aria-labelledby="continuar"
          className="mt-14 rounded-2xl bg-profundo p-6 text-texto-claro sm:p-8"
        >
          <h2 id="continuar" className="text-2xl font-bold tracking-tight">
            Gostou do jeito de aprender?
          </h2>
          <p className="mt-3 leading-relaxed text-texto-claro-secundario">
            Continue estudando pelo aplicativo Cálculo Trivial no Android e
            volte aqui quando as próximas aulas públicas saírem.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
            >
              Baixar na Google Play
            </a>
            <Link
              href="/aprender"
              className="flex min-h-12 items-center justify-center rounded-xl border border-texto-claro-secundario/50 px-6 font-medium text-texto-claro transition-colors hover:border-ciano hover:text-ciano"
            >
              Voltar para Aprender
            </Link>
          </div>
        </section>
      </div>
      </div>
      <BarraLateral atual="derivadas" />
    </article>
    </ProtecaoAula>
  );
}
