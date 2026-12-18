import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Funções: a regra que transforma entrada em saída",
  description:
    "Aula pública e gratuita de Funções: conceito, notação f(x), exemplo resolvido com gráfico e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const tableRows = [
  { x: -1, fx: -1 },
  { x: 0, fx: 1 },
  { x: 1, fx: 3 },
  { x: 2, fx: 5 },
  { x: 3, fx: 7 },
];

const exercises = [
  {
    title: "Exercício 1 — cálculo direto",
    statement: "Se f(x) = 3x − 2, quanto vale f(4)?",
    answer: (
      <>
        <p>
          Substitua o x por 4: f(4) = 3 · 4 − 2 = 12 − 2 ={" "}
          <strong>10</strong>.
        </p>
        <p className="mt-2">
          A ordem importa: primeiro a multiplicação, depois a subtração.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 2 — cuidado com o sinal",
    statement: "Se g(x) = x² − 1, quanto vale g(−3)?",
    answer: (
      <>
        <p>
          Substitua o x por −3, com parênteses: g(−3) = (−3)² − 1 = 9 − 1 ={" "}
          <strong>8</strong>.
        </p>
        <p className="mt-2">
          O erro clássico é escrever −3² = −9. Com os parênteses, o sinal
          também é elevado ao quadrado: (−3) · (−3) = 9.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 3 — função no dia a dia",
    statement:
      "Uma corrida cobra R$ 6,00 de bandeirada mais R$ 2,50 por quilômetro rodado. Escreva a função do custo C(d), em que d é a distância em quilômetros, e calcule o custo de uma corrida de 8 km.",
    answer: (
      <>
        <p>
          O custo é a bandeirada fixa mais o valor por quilômetro:{" "}
          <strong>C(d) = 6 + 2,5d</strong>.
        </p>
        <p className="mt-2">
          Para d = 8: C(8) = 6 + 2,5 · 8 = 6 + 20 = <strong>R$ 26,00</strong>
          .
        </p>
      </>
    ),
  },
];

function LineGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico da função f de x igual a 2x mais 1: uma reta crescente que passa pelos pontos menos 1, menos 1; 0, 1; 1, 3; 2, 5; e 3, 7"
        className="h-auto w-full"
      >
        <defs>
          <pattern
            id="grade-aula"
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
        <rect width="560" height="420" fill="url(#grade-aula)" />
        <line x1="20" y1="340" x2="540" y2="340" stroke="#475467" strokeWidth="1.5" />
        <line x1="140" y1="20" x2="140" y2="400" stroke="#475467" strokeWidth="1.5" />
        <line x1="5" y1="400" x2="455" y2="20" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" className="anim-draw" />
        {tableRows.map((row, index) => (
          <circle
            key={row.x}
            cx={140 + row.x * 90}
            cy={340 - row.fx * 40}
            r="6"
            fill="#06b6d4"
            stroke="#ffffff"
            strokeWidth="2"
            className="anim-pop"
            style={{ animationDelay: `${0.5 + index * 0.35}s` }}
          />
        ))}
        <text x="520" y="330" fill="#475467" fontSize="18" fontStyle="italic">
          x
        </text>
        <text x="152" y="36" fill="#475467" fontSize="18" fontStyle="italic">
          y
        </text>
        <text x="420" y="52" fill="#4f46e5" fontSize="20" fontWeight="bold">
          f(x) = 2x + 1
        </text>
      </svg>
      <figcaption className="mt-4 text-center text-texto-secundario">
        Cada ponto da reta é um par (x, f(x)) da tabela. Como a regra é
        sempre a mesma, os pontos se alinham.
      </figcaption>
    </figure>
  );
}

export default function FuncoesPage() {
  return (
    <ProtecaoAula aulaId="funcoes">
    <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Funções</span>
      </nav>

      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Aula 1 · Nível introdutório
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Funções: a regra que transforma entrada em saída
        </h1>

        <div className="mt-8 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula, você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Entender o que é uma função, sem decoreba;</li>
            <li>Ler e usar a notação f(x) com confiança;</li>
            <li>Montar uma tabela de valores e enxergar a função no gráfico.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> operações
            básicas com números inteiros e uma ideia do plano cartesiano
            (eixos x e y). Nada além disso.
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: uma máquina de transformar números
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Imagine uma máquina: você coloca um número na entrada, ela aplica
            sempre a mesma regra e devolve um número na saída. Uma{" "}
            <strong className="text-texto">função</strong> é exatamente isso —
            uma regra que associa a cada entrada{" "}
            <strong className="text-texto">uma única</strong> saída.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            A entrada costuma ser chamada de <strong className="text-texto">x</strong>{" "}
            e a saída, de <strong className="text-texto">f(x)</strong>, que se
            lê “f de x”. Atenção ao erro mais comum de quem está começando:{" "}
            <strong className="text-texto">
              f(x) não é “f vezes x”
            </strong>
            . Os parênteses só indicam qual número entrou na máquina.
          </p>

          <div aria-hidden="true" className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-borda bg-superficie p-6 text-center">
            <span className="anim-machine-in rounded-xl bg-fundo px-4 py-3 font-bold text-texto">entra x = 3</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">f(x) = 2x + 1</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="anim-machine-out rounded-xl bg-fundo px-4 py-3 font-bold text-texto">sai f(3) = 7</span>
          </div>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            Dois nomes que você vai ver muito: o conjunto das entradas
            possíveis é o <strong className="text-texto">domínio</strong>, e o
            conjunto das saídas que realmente aparecem é a{" "}
            <strong className="text-texto">imagem</strong>. Por enquanto,
            guarde a ideia — os detalhes vêm nas próximas aulas.
          </p>
        </section>

        <section aria-labelledby="exemplo" className="mt-12">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: f(x) = 2x + 1
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            A regra desta máquina é: <em>dobre o número e some 1</em>. Se
            entra x = 3, sai f(3) = 2 · 3 + 1 ={" "}
            <strong className="text-texto">7</strong>. Simples assim: troque o
            x pelo número que entrou e faça a conta.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            Repetindo para alguns valores, montamos a tabela:
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-borda bg-superficie">
            <table className="w-full text-left">
              <caption className="sr-only">
                Tabela de valores da função f de x igual a 2x mais 1
              </caption>
              <thead>
                <tr className="border-b border-borda bg-fundo">
                  <th scope="col" className="px-5 py-3 font-bold text-texto">
                    x (entrada)
                  </th>
                  <th scope="col" className="px-5 py-3 font-bold text-texto">
                    Conta: 2x + 1
                  </th>
                  <th scope="col" className="px-5 py-3 font-bold text-texto">
                    f(x) (saída)
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row) => (
                  <tr key={row.x} className="border-b border-borda last:border-0">
                    <td className="px-5 py-3 text-texto-secundario">{row.x}</td>
                    <td className="px-5 py-3 text-texto-secundario">
                      2 · ({row.x}) + 1
                    </td>
                    <td className="px-5 py-3 font-medium text-texto">{row.fx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-lg leading-relaxed text-texto-secundario">
            Agora marque cada par (x, f(x)) no plano cartesiano. Repare no
            padrão: toda vez que o x aumenta 1, o f(x) aumenta 2 — é o “dobre”
            da regra aparecendo no desenho. Por isso os pontos formam uma{" "}
            <strong className="text-texto">reta</strong>:
          </p>

          <LineGraph />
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
            Quer continuar estudando funções e cálculo pelos livros clássicos?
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
              norte-americana. São Paulo: Cengage, 2017. — O mais usado nas
              universidades brasileiras: exposição visual, muitos exemplos e
              exercícios.
            </li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">
                ANTON, Howard; BIVENS, Irl; DAVIS, Stephen.
              </strong>{" "}
              <cite>Cálculo</cite>, vol. 1. 10ª ed. Porto Alegre: Bookman,
              2014. — Clareza de exposição e forte relação com aplicações do
              mundo real.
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
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">
                IEZZI, Gelson; MURAKAMI, Carlos.
              </strong>{" "}
              <cite>
                Fundamentos de Matemática Elementar, vol. 1: Conjuntos,
                Funções
              </cite>
              . 9ª ed. São Paulo: Atual, 2013. — Para fortalecer a base de
              funções antes do cálculo.
            </li>
          </ul>
        </section>


        <section aria-labelledby="atividades" className="mt-14 rounded-2xl border border-primaria/30 bg-superficie p-6 sm:p-8">
          <h2 id="atividades" className="text-2xl font-bold tracking-tight text-texto">Pratique com atividades interativas</h2>
          <p className="mt-3 leading-relaxed text-texto-secundario">Dez questões com feedback imediato e explicação de cada resposta, pra fixar o conceito de função.</p>
          <Link href="/aprender/funcoes/atividades" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover">Começar as atividades</Link>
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
      <BarraLateral atual="funcoes" />
    </article>
    </ProtecaoAula>
  );
}
