import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Aplicações da derivada: máximos, mínimos e otimização",
  description:
    "Aula pública e gratuita de cálculo: crescimento e decrescimento, pontos críticos, máximos e mínimos e otimização com a derivada, com exemplo resolvido, gráfico e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const exercises = [
  {
    title: "Exercício 1 — ponto crítico",
    statement: "Para f(x) = x² − 6x + 5, em que x a função atinge o mínimo?",
    answer: (
      <p>
        f′(x) = 2x − 6. Igualando a zero: 2x = 6, x = <strong>3</strong>. Como
        a parábola abre para cima, é ponto de <strong>mínimo</strong> (f(3) = −4).
      </p>
    ),
  },
  {
    title: "Exercício 2 — crescendo ou decrescendo?",
    statement: "Se f′(x) = 3x² − 12, em que intervalos f cresce?",
    answer: (
      <p>
        f′(x) &gt; 0 quando x² &gt; 4, ou seja, <strong>x &lt; −2 ou x &gt; 2</strong>.
        Entre −2 e 2 a derivada é negativa e f decresce.
      </p>
    ),
  },
  {
    title: "Exercício 3 — otimização",
    statement: "Um retângulo tem perímetro 40 m. Qual lado maximiza a área?",
    answer: (
      <p>
        Se um lado é x, o outro é 20 − x e a área é A(x) = x(20 − x) = 20x − x².
        A′(x) = 20 − 2x = 0 → x = <strong>10 m</strong>: o quadrado 10×10, área
        máxima de 100 m².
      </p>
    ),
  },
];

function AplicacoesGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico de uma função que sobe até um máximo, desce até um mínimo e volta a subir, com os pontos críticos marcados onde a tangente é horizontal"
        className="h-auto w-full"
      >
        <line x1="60" y1="370" x2="530" y2="370" stroke="#475467" strokeWidth="2" />
        <line x1="140" y1="30" x2="140" y2="390" stroke="#475467" strokeWidth="2" />
        <path
          d="M 70 340 C 150 200, 200 110, 260 130 C 320 150, 350 300, 410 300 C 460 300, 500 200, 520 110"
          fill="none"
          stroke="#4f46e5"
          strokeWidth="4"
          className="anim-draw"
        />
        {[
          [260, 130, "máximo"],
          [410, 300, "mínimo"],
        ].map(([cx, cy, label]) => (
          <g key={label as string}>
            <circle cx={cx} cy={cy} r="7" fill="#b42318" />
            <text x={(cx as number) + 14} y={(cy as number) - 10} fontSize="17" fill="#101828">
              {label}
            </text>
          </g>
        ))}
        <text x="505" y="395" fontSize="18" fill="#475467">x</text>
        <text x="112" y="45" fontSize="18" fill="#475467">y</text>
      </svg>
      <figcaption className="mt-4 text-center text-texto-secundario">
        f′(x) = 0: a cada passo em x, o valor dobra — por isso a curva
        acelera e nunca toca o eixo x.
      </figcaption>
    </figure>
  );
}

export default function AplicacoesDerivadaPage() {
  return (
    <ProtecaoAula aulaId="aplicacoes-da-derivada">
      <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
        <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
          <Link href="/aprender" className="font-medium text-primaria hover:underline">
            Aprender
          </Link>{" "}
          <span aria-hidden="true">›</span>{" "}
          <span aria-current="page">Aplicações da derivada</span>
        </nav>

        <div className="mt-8 max-w-[68ch]">
          <p className="font-medium uppercase tracking-[0.18em] text-primaria">
            Aula 6 · Cálculo
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
            Aplicações da derivada: onde a função vira
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            A derivada não serve só para calcular inclinação: ela diz onde a função cresce, onde decresce e onde atinge o maior ou o menor valor. É a ferramenta por trás de toda otimização.
          </p>
        </div>

        <div className="mt-10 max-w-[68ch] rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Ler crescimento e decrescimento pelo sinal de f′(x).</li>
            <li>Encontrar pontos críticos resolvendo f′(x) = 0.</li>
            <li>Resolver problemas de máximo e mínimo (otimização).</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> Aula 4 (Derivadas) e Aula 5 (Integrais).
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12 max-w-[68ch]">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: o sinal da derivada manda
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Se <strong className="text-texto">f′(x) &gt; 0</strong>, a função está <em>crescendo</em> naquele trecho; se f′(x) &lt; 0, está <em>decrescendo</em>. Onde a derivada zera, a tangente fica horizontal: é um <strong className="text-texto">ponto crítico</strong>, candidato a máximo ou mínimo local.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            O teste é simples: se f′ muda de <strong className="text-texto">positiva para negativa</strong>, é máximo; de negativa para positiva, mínimo. Em problemas de <strong className="text-texto">otimização</strong> — maior área, menor custo, maior lucro — o roteiro é sempre o mesmo: monte a função, derive, iguale a zero e interprete.
          </p>

          <div
            aria-hidden="true"
            className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-borda bg-superficie p-6 text-center"
          >
            <span className="anim-machine-in rounded-xl bg-fundo px-4 py-3 font-bold text-texto">
              f′ muda + → −
            </span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">
              f′(x) = 0
            </span>
            <span className="text-2xl text-primaria">→</span>
            <span className="anim-machine-out rounded-xl bg-fundo px-4 py-3 font-bold text-texto">
              máximo local
            </span>
          </div>
        </section>

        <section aria-labelledby="exemplo" className="mt-12 max-w-[68ch]">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: o lucro máximo
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Uma loja lucra L(x) = −x² + 40x − 300 reais vendendo x unidades. L′(x) = −2x + 40. Igualando a zero: x = 20. Como a parábola abre para baixo, é máximo: L(20) = −400 + 800 − 300 = 100 reais de lucro máximo vendendo 20 unidades.
          </p>
          <AplicacoesGraph />
          <p className="text-lg leading-relaxed text-texto-secundario">
            Antes de 20, L′ &gt; 0 (lucro crescendo); depois, L′ &lt; 0 (lucro caindo). O gráfico abaixo mostra a ideia geral: máximo e mínimo onde a tangente é horizontal.
          </p>
        </section>

        <section aria-labelledby="exercicios" className="mt-12 max-w-[68ch]">
          <h2 id="exercicios" className="text-3xl font-bold tracking-tight text-texto">
            Agora é com você
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Tente resolver no papel antes de abrir o gabarito.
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

        <section aria-labelledby="referencias" className="mt-14 max-w-[68ch]">
          <h2 id="referencias" className="text-3xl font-bold tracking-tight text-texto">
            Para aprofundar
          </h2>
          <ul className="mt-6 space-y-4">
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">STEWART, James.</strong> <cite>Cálculo</cite>, vol. 1. Tradução da 8ª edição norte-americana. São Paulo: Cengage, 2017. — Capítulo de aplicações da derivada, com muitos problemas de otimização.</li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">GUIDORIZZI, Hamilton Luiz.</strong> <cite>Um Curso de Cálculo</cite>, vol. 1. 6ª ed. Rio de Janeiro: LTC, 2018. — Máximos e mínimos com rigor e exemplos clássicos.
            </li>
          </ul>
        </section>

        <section aria-labelledby="pratique" className="mt-14 max-w-[68ch]">
          <h2 id="pratique" className="text-3xl font-bold tracking-tight text-texto">
            Pratique com atividades interativas
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Dez questões com feedback imediato. Acertando pelo menos 8, você
            conclui a trilha de cálculo da Aula 6.
          </p>
          <Link
            href="/aprender/aplicacoes-da-derivada/atividades"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Fazer atividades
          </Link>
        </section>

        <div className="mt-14 rounded-2xl bg-profundo p-6 text-texto-claro sm:p-8">
          <h2 className="text-2xl font-bold">Continue no aplicativo</h2>
          <p className="mt-3 max-w-[60ch] leading-relaxed text-texto-claro-secundario">
            No Cálculo Trivial para Android você treina a trilha completa, do
            pré-cálculo às derivadas, direto do celular.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
            >
              Baixar na Google Play
            </a>
            <Link
              href="/aprender"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-texto-claro-secundario/50 px-6 font-medium text-texto-claro transition-colors hover:border-ciano hover:text-ciano"
            >
              Voltar para Aprender
            </Link>
          </div>
        </div>
        </div>
      <BarraLateral atual="aplicacoes-da-derivada" />
    </article>
    </ProtecaoAula>
  );
}
