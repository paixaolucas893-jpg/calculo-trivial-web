import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Exponencial e logaritmo: crescimento que acelera",
  description:
    "Aula pública e gratuita de pré-cálculo: função exponencial, logaritmo como expoente, propriedades, exemplo resolvido com gráfico e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const exercises = [
  {
    title: "Exercício 1 — valor da exponencial",
    statement: "Para f(x) = 3^x, quanto vale f(3)?",
    answer: (
      <p>
        f(3) = 3³ = 3·3·3 = <strong>27</strong>. Na exponencial, quem varia é
        o expoente — a base fica fixa.
      </p>
    ),
  },
  {
    title: "Exercício 2 — logaritmo como expoente",
    statement: "Quanto vale log₂ 64?",
    answer: (
      <p>
        Pergunte: “2 elevado a quanto dá 64?” Como 2⁶ = 64,{" "}
        <strong>log₂ 64 = 6</strong>.
      </p>
    ),
  },
  {
    title: "Exercício 3 — resolvendo com logaritmo",
    statement: "Uma cultura tem 100 bactérias e dobra a cada hora. Em quantas horas chega a 1600?",
    answer: (
      <p>
        100·2^t = 1600 → 2^t = 16 → t = <strong>4 horas</strong>. O logaritmo
        é a ferramenta que “desce” o expoente: t = log₂ 16 = 4.
      </p>
    ),
  },
];

function ExpGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico da função exponencial f de x igual a 2 elevado a x, passando pelos pontos 0,1, 1,2, 2,4 e 3,8, crescendo cada vez mais rápido e sem tocar o eixo x"
        className="h-auto w-full"
      >
        <line x1="60" y1="370" x2="530" y2="370" stroke="#475467" strokeWidth="2" />
        <line x1="140" y1="30" x2="140" y2="390" stroke="#475467" strokeWidth="2" />
        <path
          d="M 70 362 C 160 355, 230 340, 300 300 C 370 260, 430 180, 480 60"
          fill="none"
          stroke="#4f46e5"
          strokeWidth="4"
          className="anim-draw"
        />
        {[
          [140, 330, "(0, 1)"],
          [230, 300, "(1, 2)"],
          [320, 240, "(2, 4)"],
          [410, 120, "(3, 8)"],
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
        f(x) = 2^x: a cada passo em x, o valor dobra — por isso a curva
        acelera e nunca toca o eixo x.
      </figcaption>
    </figure>
  );
}

export default function ExponencialLogaritmoPage() {
  return (
    <ProtecaoAula aulaId="exponencial-e-logaritmo">
      <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
        <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
          <Link href="/aprender" className="font-medium text-primaria hover:underline">
            Aprender
          </Link>{" "}
          <span aria-hidden="true">›</span>{" "}
          <span aria-current="page">Exponencial e logaritmo</span>
        </nav>

        <div className="mt-8 max-w-[68ch]">
          <p className="font-medium uppercase tracking-[0.18em] text-primaria">
            Pré-cálculo · Complemento
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
            Exponencial e logaritmo: crescimento que acelera
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Juros compostos, população, decaimento radioativo: tudo que
            multiplica pelo mesmo fator a cada período é exponencial. E o
            logaritmo é a pergunta inversa: “elevado a quanto?”.
          </p>
        </div>

        <div className="mt-10 max-w-[68ch] rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Reconhecer a função exponencial f(x) = a^x e seu gráfico.</li>
            <li>Entender logaritmo como expoente: log₂ 8 = 3 porque 2³ = 8.</li>
            <li>Usar as propriedades que transformam produto em soma.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> Aula 1
            (Funções) e potenciação básica.
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12 max-w-[68ch]">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: multiplicar sempre pelo mesmo fator
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Na <strong className="text-texto">função exponencial</strong> f(x)
            = a^x, a variável está no expoente. Se a &gt; 1, a função cresce —
            e cresce cada vez mais rápido, porque a cada passo o valor é{" "}
            <em>multiplicado</em> por a. Se 0 &lt; a &lt; 1, ela decresce,
            aproximando-se de zero sem nunca chegar lá.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            O <strong className="text-texto">logaritmo</strong> desfaz a
            exponencial: log₂ 8 = 3 lê-se “o expoente que, aplicado ao 2,
            produz 8, é 3”. Daí as propriedades famosas: log(a·b) = log a +
            log b (produto vira soma) e log(a²) = 2·log a (expoente desce
            multiplicando). No cálculo, o logaritmo natural ln (base e ≈
            2,718) aparece o tempo todo.
          </p>

          <div
            aria-hidden="true"
            className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-borda bg-superficie p-6 text-center"
          >
            <span className="anim-machine-in rounded-xl bg-fundo px-4 py-3 font-bold text-texto">
              entra x = 3
            </span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">
              f(x) = 2^x
            </span>
            <span className="text-2xl text-primaria">→</span>
            <span className="anim-machine-out rounded-xl bg-fundo px-4 py-3 font-bold text-texto">
              sai f(3) = 8
            </span>
          </div>
        </section>

        <section aria-labelledby="exemplo" className="mt-12 max-w-[68ch]">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: a tabela que dobra
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Para f(x) = 2^x: f(0) = 1, f(1) = 2, f(2) = 4, f(3) = 8, f(4) =
            16. Repare: x anda de 1 em 1 (soma), mas f(x) dobra (multiplica).
            É essa diferença que faz a exponencial vencer qualquer polinômio
            no longo prazo — ideia que volta nos limites no infinito.
          </p>
          <ExpGraph />
          <p className="text-lg leading-relaxed text-texto-secundario">
            E o caminho de volta: se 2^x = 16, então x = log₂ 16 ={" "}
            <strong className="text-texto">4</strong>.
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
              <strong className="text-texto">IEZZI, Gelson; MURAKAMI, Carlos.</strong>{" "}
              <cite>Fundamentos de Matemática Elementar</cite>, vol. 2:
              Logaritmos. 9ª ed. São Paulo: Atual, 2013. — O volume dedicado
              a exponencial e logaritmo no ensino médio brasileiro.
            </li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">STEWART, James.</strong>{" "}
              <cite>Cálculo</cite>, vol. 1. Tradução da 8ª edição
              norte-americana. São Paulo: Cengage, 2017. — Revisão de
              exponencial e logaritmo logo no capítulo inicial.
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
            href="/aprender/exponencial-e-logaritmo/atividades"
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
      <BarraLateral atual="exponencial-e-logaritmo" />
    </article>
    </ProtecaoAula>
  );
}
