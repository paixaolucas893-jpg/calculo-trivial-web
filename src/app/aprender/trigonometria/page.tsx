import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Trigonometria: seno, cosseno e o círculo",
  description:
    "Aula pública e gratuita de pré-cálculo: seno, cosseno e tangente, círculo trigonométrico, ângulos notáveis, exemplo resolvido com gráfico e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const exercises = [
  {
    title: "Exercício 1 — ângulo notável",
    statement: "Quanto vale sen 30°?",
    answer: (
      <p>
        <strong>sen 30° = 1/2</strong>. É o menor dos notáveis: 30°, 45° e 60°
        valem a pena decorar.
      </p>
    ),
  },
  {
    title: "Exercício 2 — identidade fundamental",
    statement: "Se sen x = 3/5 e x está no primeiro quadrante, quanto vale cos x?",
    answer: (
      <p>
        sen²x + cos²x = 1 → cos²x = 1 − 9/25 = 16/25 → cos x ={" "}
        <strong>4/5</strong> (positivo no primeiro quadrante).
      </p>
    ),
  },
  {
    title: "Exercício 3 — altura com tangente",
    statement: "A 20 m de um prédio, o ângulo até o topo é 45°. Qual a altura?",
    answer: (
      <p>
        tg 45° = altura/20 = 1, logo a altura é <strong>20 m</strong>. Com
        45°, cateto oposto e adjacente são iguais.
      </p>
    ),
  },
];

function SenoGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico da função seno, uma onda que sobe até 1, volta a zero, desce até menos 1 e retorna, repetindo a cada volta completa"
        className="h-auto w-full"
      >
        <line x1="60" y1="370" x2="530" y2="370" stroke="#475467" strokeWidth="2" />
        <line x1="140" y1="30" x2="140" y2="390" stroke="#475467" strokeWidth="2" />
        <path
          d="M 60 220 C 130 90, 200 90, 260 220 C 320 350, 390 350, 450 220 C 490 140, 515 120, 530 130"
          fill="none"
          stroke="#4f46e5"
          strokeWidth="4"
          className="anim-draw"
        />
        {[
          [160, 110, "máximo 1"],
          [260, 220, "zero"],
          [360, 330, "mínimo −1"],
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
        sen x: a cada passo em x, o valor dobra — por isso a curva
        acelera e nunca toca o eixo x.
      </figcaption>
    </figure>
  );
}

export default function TrigonometriaPage() {
  return (
    <ProtecaoAula aulaId="trigonometria">
      <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
        <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
          <Link href="/aprender" className="font-medium text-primaria hover:underline">
            Aprender
          </Link>{" "}
          <span aria-hidden="true">›</span>{" "}
          <span aria-current="page">Trigonometria</span>
        </nav>

        <div className="mt-8 max-w-[68ch]">
          <p className="font-medium uppercase tracking-[0.18em] text-primaria">
            Pré-cálculo · Complemento
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
            Trigonometria: a matemática das ondas
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Som, luz, maré, roda-gigante: tudo que se repete em ciclo é descrito por seno e cosseno. E no cálculo, eles voltam nos limites e nas derivadas.
          </p>
        </div>

        <div className="mt-10 max-w-[68ch] rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Entender seno, cosseno e tangente no triângulo e no círculo.</li>
            <li>Conhecer os ângulos notáveis: 30°, 45° e 60°.</li>
            <li>Usar a identidade sen²x + cos²x = 1.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> Aula 1 (Funções) e triângulo retângulo.
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12 max-w-[68ch]">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: razões que viram funções
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Num triângulo retângulo, <strong className="text-texto">seno</strong> é cateto oposto ÷ hipotenusa, <strong className="text-texto">cosseno</strong> é adjacente ÷ hipotenusa e <strong className="text-texto">tangente</strong> é oposto ÷ adjacente. No <em>círculo trigonométrico</em> (raio 1), cada ângulo vira um ponto: cosseno é a coordenada x, seno é a coordenada y.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            Daí a identidade mais famosa da trigonometria: <strong className="text-texto">sen²x + cos²x = 1</strong> — é Pitágoras no círculo de raio 1. E os ângulos notáveis: sen 30° = 1/2, sen 45° = √2/2, sen 60° = √3/2 (cosseno é o espelho: cos 30° = √3/2, cos 45° = √2/2, cos 60° = 1/2).
          </p>

          <div
            aria-hidden="true"
            className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-borda bg-superficie p-6 text-center"
          >
            <span className="anim-machine-in rounded-xl bg-fundo px-4 py-3 font-bold text-texto">
              entra ângulo 30°
            </span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">
              sen x
            </span>
            <span className="text-2xl text-primaria">→</span>
            <span className="anim-machine-out rounded-xl bg-fundo px-4 py-3 font-bold text-texto">
              sai 1/2
            </span>
          </div>
        </section>

        <section aria-labelledby="exemplo" className="mt-12 max-w-[68ch]">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: a onda do seno
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Girando no círculo, a altura do ponto (seno) sobe até 1 em 90°, volta a 0 em 180°, desce até −1 em 270° e retorna em 360°. Desenrolando esse giro no eixo x, nasce a onda do gráfico — que se repete a cada volta completa (período 360°, ou 2π radianos).
          </p>
          <SenoGraph />
          <p className="text-lg leading-relaxed text-texto-secundario">
            No cálculo os ângulos são medidos em <strong className="text-texto">radianos</strong>: 180° = π rad, 90° = π/2, 30° = π/6. É nessa medida que vale o limite famoso lim (x→0) sen x / x = 1, que você verá na Aula 2.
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
              <strong className="text-texto">IEZZI, Gelson.</strong> <cite>Fundamentos de Matemática Elementar</cite>, vol. 3: Trigonometria. 9ª ed. São Paulo: Atual, 2013. — O volume dedicado à trigonometria no ensino médio brasileiro.</li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">STEWART, James.</strong> <cite>Cálculo</cite>, vol. 1. Tradução da 8ª edição norte-americana. São Paulo: Cengage, 2017. — Revisão de trigonometria no capítulo inicial.
            </li>
          </ul>
        </section>

        <section aria-labelledby="pratique" className="mt-14 max-w-[68ch]">
          <h2 id="pratique" className="text-3xl font-bold tracking-tight text-texto">
            Pratique com atividades interativas
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Dez questões com feedback imediato. Acertando pelo menos 8, você
            desbloqueia a Aula 2, Limites.
          </p>
          <Link
            href="/aprender/trigonometria/atividades"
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
      <BarraLateral atual="trigonometria" />
    </article>
    </ProtecaoAula>
  );
}
