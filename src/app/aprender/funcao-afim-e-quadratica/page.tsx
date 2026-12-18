import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Função afim e quadrática: reta e parábola",
  description:
    "Aula pública e gratuita de pré-cálculo: função afim f(x) = ax + b, função quadrática, raízes, vértice da parábola, exemplo resolvido com gráfico e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const exercises = [
  {
    title: "Exercício 1 — zero da função afim",
    statement: "Para f(x) = 2x + 6, em que x a função vale zero?",
    answer: (
      <>
        <p>
          2x + 6 = 0 → 2x = −6 → <strong>x = −3</strong>. É onde a reta
          cruza o eixo x.
        </p>
        <p className="mt-2">
          E o 6 é onde ela cruza o eixo y: f(0) = 6.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 2 — raízes da quadrática",
    statement: "Quais são as raízes de f(x) = x² − 5x + 6?",
    answer: (
      <>
        <p>
          Dois números com soma 5 e produto 6: 2 e 3. Logo,{" "}
          <strong>x = 2 e x = 3</strong> — onde a parábola cruza o eixo x.
        </p>
        <p className="mt-2">
          Conferindo: f(2) = 4 − 10 + 6 = 0 e f(3) = 9 − 15 + 6 = 0.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 3 — vértice da parábola",
    statement: "Qual é o vértice de f(x) = x² − 4x + 3?",
    answer: (
      <>
        <p>
          O x do vértice fica no meio das raízes 1 e 3: x = 2. E f(2) = 4 −
          8 + 3 = −1. Vértice: <strong>(2, −1)</strong>, o ponto mais baixo
          da parábola.
        </p>
        <p className="mt-2">
          Pela fórmula: x do vértice = −b/(2a) = 4/2 = 2. Mesmo resultado.
        </p>
      </>
    ),
  },
];

function ParabolaGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico da parábola f de x igual a x ao quadrado menos 4x mais 3, cruzando o eixo x nas raízes 1 e 3, com vértice no ponto 2, menos 1"
        className="h-auto w-full"
      >
        <defs>
          <pattern
            id="grade-afim-quadratica"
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
        <rect width="560" height="420" fill="url(#grade-afim-quadratica)" />
        <line x1="20" y1="300" x2="540" y2="300" stroke="#475467" strokeWidth="1.5" />
        <line x1="140" y1="20" x2="140" y2="400" stroke="#475467" strokeWidth="1.5" />
        <polyline points="105,116 112,133 119,150 126,166 133,181 140,195 147,209 154,222 161,234 168,245 175,256 182,266 189,276 196,285 203,293 210,300 217,307 224,313 231,318 238,322 245,326 252,329 259,332 266,334 273,335 280,335 287,335 294,334 301,332 308,329 315,326 322,322 329,318 336,313 343,307 350,300 357,293 364,285 371,276 378,266 385,256 392,245 399,234 406,222 413,209 420,195 427,181 434,166 441,150 448,133 455,116" fill="none" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" className="anim-draw" />
        <circle cx="210" cy="300" r="6" fill="#b42318" stroke="#ffffff" strokeWidth="2" className="anim-pop" style={{ animationDelay: "0.7s" }} />
        <circle cx="350" cy="300" r="6" fill="#b42318" stroke="#ffffff" strokeWidth="2" className="anim-pop" style={{ animationDelay: "0.9s" }} />
        <circle cx="280" cy="335" r="7" fill="#06b6d4" stroke="#ffffff" strokeWidth="2" className="anim-pop" style={{ animationDelay: "1.1s" }} />
        <text x="520" y="290" fill="#475467" fontSize="18" fontStyle="italic">
          x
        </text>
        <text x="152" y="36" fill="#475467" fontSize="18" fontStyle="italic">
          y
        </text>
        <text x="60" y="100" fill="#4f46e5" fontSize="20" fontWeight="bold">
          f(x) = x² − 4x + 3
        </text>
        <text x="196" y="282" fill="#b42318" fontSize="16" fontWeight="bold">
          raiz 1
        </text>
        <text x="338" y="282" fill="#b42318" fontSize="16" fontWeight="bold">
          raiz 3
        </text>
        <text x="296" y="352" fill="#0e7490" fontSize="16" fontWeight="bold">
          vértice (2, −1)
        </text>
      </svg>
      <figcaption className="mt-4 text-center text-texto-secundario">
        A parábola de x² − 4x + 3: raízes em 1 e 3, vértice em (2, −1).
      </figcaption>
    </figure>
  );
}

export default function FuncaoAfimQuadraticaPage() {
  return (
    <ProtecaoAula aulaId="funcao-afim-e-quadratica">
    <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Função afim e quadrática</span>
      </nav>

      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Pré-cálculo · Complemento da Aula 1
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Função afim e quadrática: reta e parábola
        </h1>

        <div className="mt-8 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula, você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Ler a função afim f(x) = ax + b: inclinação e intercepto;</li>
            <li>Reconhecer a parábola da função quadrática;</li>
            <li>Encontrar raízes e vértice sem decorar fórmula.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> a Aula 1
            (Funções) e equações do 1º e 2º grau.
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: as duas funções mais usadas do pré-cálculo
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            A <strong className="text-texto">função afim</strong>, f(x) = ax +
            b, desenha uma <strong className="text-texto">reta</strong>. O{" "}
            <em>a</em> é a inclinação: quanto a saída muda a cada passo de x
            (é a derivada constante que você viu na Aula 4). O <em>b</em> é
            onde a reta cruza o eixo y. Se a &gt; 0, a reta sobe; se a &lt;
            0, desce.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            A <strong className="text-texto">função quadrática</strong>, f(x)
            = ax² + bx + c, desenha uma{" "}
            <strong className="text-texto">parábola</strong>. Se a &gt; 0, ela
            abre para cima e tem ponto mínimo; se a &lt; 0, abre para baixo e
            tem ponto máximo. Esse ponto extremo é o{" "}
            <strong className="text-texto">vértice</strong>, e onde a
            parábola cruza o eixo x ficam as{" "}
            <strong className="text-texto">raízes</strong>.
          </p>

          <div aria-hidden="true" className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-borda bg-superficie p-6 text-center">
            <span className="anim-machine-in rounded-xl bg-fundo px-4 py-3 font-bold text-texto">f(x) = ax + b</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">reta</span>
            <span className="text-2xl text-primaria">·</span>
            <span className="anim-machine-out rounded-xl bg-fundo px-4 py-3 font-bold text-texto">f(x) = ax² + bx + c</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">parábola</span>
          </div>
        </section>

        <section aria-labelledby="exemplo" className="mt-12">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: raízes e vértice de x² − 4x + 3
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Para as raízes, procure dois números com soma 4 e produto 3: são
            1 e 3. Então f(x) = (x − 1)(x − 3), e a parábola cruza o eixo x
            em <strong className="text-texto">x = 1 e x = 3</strong>.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            O vértice fica exatamente no meio das raízes: x = 2. Calculando,
            f(2) = 4 − 8 + 3 = −1. Vértice{" "}
            <strong className="text-texto">(2, −1)</strong>: como a = 1 &gt;
            0, é o ponto mais baixo da parábola — o valor mínimo da função.
          </p>

          <ParabolaGraph />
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
          <p className="mt-3 leading-relaxed text-texto-secundario">Dez questões com feedback imediato e explicação de cada resposta, pra fixar reta, parábola, raízes e vértice.</p>
          <Link href="/aprender/funcao-afim-e-quadratica/atividades" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover">Começar as atividades</Link>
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
      <BarraLateral atual="funcao-afim-e-quadratica" />
    </article>
    </ProtecaoAula>
  );
}
