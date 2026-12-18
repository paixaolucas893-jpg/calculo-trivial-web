import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Limites: para onde a função está indo",
  description:
    "Aula pública e gratuita de Limites: a ideia de aproximação, limites laterais, exemplo resolvido com tabela e gráfico e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const tableRows = [
  { x: "0,9", fx: "1,9" },
  { x: "0,99", fx: "1,99" },
  { x: "0,999", fx: "1,999" },
  { x: "1,001", fx: "2,001" },
  { x: "1,01", fx: "2,01" },
  { x: "1,1", fx: "2,1" },
];

const graphPoints = [
  { cx: 140, cy: 300 },
  { cx: 185, cy: 280 },
  { cx: 275, cy: 240 },
  { cx: 320, cy: 220 },
];

const exercises = [
  {
    title: "Exercício 1 — substituição direta",
    statement: "Calcule lim (x → 2) de 3x + 1.",
    answer: (
      <>
        <p>
          Quando a função se comporta bem no ponto, o limite é o próprio valor
          da função: 3 · 2 + 1 = <strong>7</strong>.
        </p>
        <p className="mt-2">
          Nem todo limite precisa de truque — o truque só aparece quando a
          substituição direta quebra, como no próximo exercício.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 2 — o 0/0 que se resolve fatorando",
    statement: "Calcule lim (x → 3) de (x² − 9) / (x − 3).",
    answer: (
      <>
        <p>
          Substituir x = 3 dá 0/0, que não é resposta. Fatore o numerador:
          x² − 9 = (x − 3)(x + 3). Cancelando o (x − 3), sobra x + 3, e o
          limite é 3 + 3 = <strong>6</strong>.
        </p>
        <p className="mt-2">
          O cancelamento vale porque, no limite, x está perto de 3, mas não é
          3 — então x − 3 não é zero.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 3 — quando o limite não existe",
    statement:
      "Uma função se aproxima de 4 quando x chega perto de 1 pela esquerda, e se aproxima de 6 quando x chega perto de 1 pela direita. O limite em x = 1 existe? Quanto vale?",
    answer: (
      <>
        <p>
          <strong>Não existe.</strong> Os limites laterais são diferentes
          (4 ≠ 6), então não há um único valor para onde a função esteja
          indo.
        </p>
        <p className="mt-2">
          Para o limite existir, os dois lados precisam concordar — é a regra
          de ouro desta aula.
        </p>
      </>
    ),
  },
];

function LimitGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico da função f de x igual a x ao quadrado menos 1, dividido por x menos 1: uma reta crescente com um buraco no ponto 1, 2, mostrando que a função não está definida em x igual a 1, mas se aproxima de 2"
        className="h-auto w-full"
      >
        <defs>
          <pattern
            id="grade-limites"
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
        <rect width="560" height="420" fill="url(#grade-limites)" />
        <line x1="20" y1="340" x2="540" y2="340" stroke="#475467" strokeWidth="1.5" />
        <line x1="140" y1="20" x2="140" y2="400" stroke="#475467" strokeWidth="1.5" />
        <line x1="50" y1="340" x2="410" y2="180" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" className="anim-draw" />
        {graphPoints.map((point, index) => (
          <circle
            key={point.cx}
            cx={point.cx}
            cy={point.cy}
            r="6"
            fill="#06b6d4"
            stroke="#ffffff"
            strokeWidth="2"
            className="anim-pop"
            style={{ animationDelay: `${0.5 + index * 0.35}s` }}
          />
        ))}
        <circle cx="230" cy="260" r="8" fill="#ffffff" stroke="#b42318" strokeWidth="3" className="anim-pop" style={{ animationDelay: "1.9s" }} />
        <text x="520" y="330" fill="#475467" fontSize="18" fontStyle="italic">
          x
        </text>
        <text x="152" y="36" fill="#475467" fontSize="18" fontStyle="italic">
          y
        </text>
        <text x="330" y="160" fill="#4f46e5" fontSize="20" fontWeight="bold">
          f(x) = (x² − 1)/(x − 1)
        </text>
        <text x="248" y="252" fill="#b42318" fontSize="17" fontWeight="bold">
          buraco em (1, 2)
        </text>
      </svg>
      <figcaption className="mt-4 text-center text-texto-secundario">
        A reta é y = x + 1, mas com um buraco em (1, 2): a função não existe
        em x = 1, e mesmo assim o limite é 2.
      </figcaption>
    </figure>
  );
}

export default function LimitesPage() {
  return (
    <ProtecaoAula aulaId="limites">
    <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Limites</span>
      </nav>

      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Aula 2 · Cálculo
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Limites: para onde a função está indo
        </h1>

        <div className="mt-8 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula, você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Entender limite como aproximação, sem decoreba;</li>
            <li>Distinguir o limite do valor da função no ponto;</li>
            <li>Resolver o caso clássico do 0/0 fatorando.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> a Aula 1
            (Funções) e fatoração básica, como x² − 1 = (x − 1)(x + 1).
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: chegar perto sem precisar chegar
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Na Aula 1, a pergunta era “quanto vale f(x) neste ponto?”. O
            cálculo começa quando a pergunta muda para:{" "}
            <strong className="text-texto">
              “para qual valor f(x) está indo quando x se aproxima deste
              ponto?”
            </strong>{" "}
            Essa é a ideia de <strong className="text-texto">limite</strong>.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            A notação é <strong className="text-texto">lim (x → 1) f(x) = 2</strong>,
            que se lê “o limite de f(x), quando x tende a 1, é 2”. Repare: ela
            fala do comportamento <em>perto</em> de x = 1 — não do que acontece{" "}
            <em>em</em> x = 1. A função pode nem existir no ponto, e o limite
            continuar existindo.
          </p>

          <div aria-hidden="true" className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-borda bg-superficie p-6 text-center">
            <span className="anim-machine-in rounded-xl bg-fundo px-4 py-3 font-bold text-texto">x → 1</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">f(x) = (x² − 1)/(x − 1)</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="anim-machine-out rounded-xl bg-fundo px-4 py-3 font-bold text-texto">f(x) → 2</span>
          </div>

          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            Dá para se aproximar pela esquerda (valores menores que 1) ou pela
            direita (maiores que 1): são os{" "}
            <strong className="text-texto">limites laterais</strong>. A regra
            de ouro:{" "}
            <strong className="text-texto">
              o limite só existe se os dois lados concordarem
            </strong>
            . Se cada lado aponta para um valor diferente, o limite não
            existe.
          </p>
        </section>

        <section aria-labelledby="exemplo" className="mt-12">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: o buraco que não atrapalha
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Considere f(x) = (x² − 1)/(x − 1). Em x = 1, a conta vira 0/0: a
            função <strong className="text-texto">não existe</strong> nesse
            ponto. Mas o que acontece <em>perto</em> de 1? Vamos testar
            valores cada vez mais próximos:
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-borda bg-superficie">
            <table className="w-full text-left">
              <caption className="sr-only">
                Valores de f de x igual a x ao quadrado menos 1, dividido por x
                menos 1, para x se aproximando de 1 pelos dois lados
              </caption>
              <thead>
                <tr className="border-b border-borda bg-fundo">
                  <th scope="col" className="px-5 py-3 font-bold text-texto">
                    x se aproximando de 1
                  </th>
                  <th scope="col" className="px-5 py-3 font-bold text-texto">
                    f(x) = (x² − 1)/(x − 1)
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row) => (
                  <tr key={row.x} className="border-b border-borda last:border-0">
                    <td className="px-5 py-3 text-texto-secundario">{row.x}</td>
                    <td className="px-5 py-3 font-medium text-texto">{row.fx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-lg leading-relaxed text-texto-secundario">
            Dos dois lados, f(x) se aproxima de 2. Logo,{" "}
            <strong className="text-texto">lim (x → 1) f(x) = 2</strong> —
            mesmo com f(1) não existindo. E dá para provar sem tabela:
            fatorando, x² − 1 = (x − 1)(x + 1), e cancelando o (x − 1) sobra
            x + 1, que em x = 1 vale 2. O cancelamento é válido porque, no
            limite, x está perto de 1, mas nunca é 1.
          </p>

          <LimitGraph />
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
            Todos os clássicos abrem o cálculo pelos limites. Estes são os
            mais usados nas universidades brasileiras — procure na biblioteca
            da sua instituição:
          </p>

          <h3 className="mt-8 text-xl font-bold text-texto">
            Clássicos internacionais
          </h3>
          <ul className="mt-4 space-y-4">
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">STEWART, James.</strong>{" "}
              <cite>Cálculo</cite>, vol. 1. Tradução da 8ª edição
              norte-americana. São Paulo: Cengage, 2017. — O capítulo 2 é
              dedicado a limites e derivadas, com a abordagem visual que virou
              referência.
            </li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">
                ANTON, Howard; BIVENS, Irl; DAVIS, Stephen.
              </strong>{" "}
              <cite>Cálculo</cite>, vol. 1. 10ª ed. Porto Alegre: Bookman,
              2014. — Limites apresentados com clareza e muitas aplicações.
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
          <p className="mt-3 leading-relaxed text-texto-secundario">Dez questões com feedback imediato e explicação de cada resposta, pra fixar a ideia de limite.</p>
          <Link href="/aprender/limites/atividades" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover">Começar as atividades</Link>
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
      <BarraLateral atual="limites" />
    </article>
    </ProtecaoAula>
  );
}
