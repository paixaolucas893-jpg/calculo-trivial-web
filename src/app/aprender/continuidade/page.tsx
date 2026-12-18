import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Continuidade: desenhar sem tirar o lápis do papel",
  description:
    "Aula pública e gratuita de Continuidade: as três condições, os tipos de descontinuidade, exemplo resolvido com gráfico e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const exercises = [
  {
    title: "Exercício 1 — verificando as três condições",
    statement: "A função f(x) = x² é contínua em x = 2? Justifique com as três condições.",
    answer: (
      <>
        <p>
          <strong>Sim.</strong> f(2) = 4 existe; o limite quando x → 2 também
          é 4; e os dois são iguais. As três condições estão satisfeitas.
        </p>
        <p className="mt-2">
          Polinômios como x² são contínuos em todos os pontos — são as
          funções mais bem-comportadas do cálculo.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 2 — tampando o buraco",
    statement:
      "Defina f(x) = (x² − 1)/(x − 1) para x ≠ 1, e f(1) = k. Qual valor de k torna f contínua em x = 1?",
    answer: (
      <>
        <p>
          Da Aula 2, o limite quando x → 1 é 2. Para a terceira condição
          valer, precisamos f(1) = limite, ou seja, <strong>k = 2</strong>.
        </p>
        <p className="mt-2">
          É por isso que esse tipo se chama descontinuidade{" "}
          <em>removível</em>: basta definir o ponto certo e o buraco some.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 3 — que tipo de descontinuidade é essa?",
    statement:
      "Uma função se aproxima de 1 pela esquerda de x = 1 e de 3 pela direita, com f(1) = 3. Ela é contínua em x = 1? Que tipo de descontinuidade aparece?",
    answer: (
      <>
        <p>
          <strong>Não é contínua.</strong> Os limites laterais são diferentes
          (1 ≠ 3), então o limite não existe e a segunda condição falha. É
          uma descontinuidade de <strong>salto</strong>.
        </p>
        <p className="mt-2">
          Diferente do buraco, o salto não tem conserto: não há valor único
          que cole os dois lados.
        </p>
      </>
    ),
  },
];

function JumpGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico de uma função com descontinuidade de salto em x igual a 1: à esquerda o gráfico está na altura 1, com um círculo vazado em 1, 1; à direita salta para a altura 3, com um ponto cheio em 1, 3"
        className="h-auto w-full"
      >
        <defs>
          <pattern
            id="grade-continuidade"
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
        <rect width="560" height="420" fill="url(#grade-continuidade)" />
        <line x1="20" y1="340" x2="540" y2="340" stroke="#475467" strokeWidth="1.5" />
        <line x1="140" y1="20" x2="140" y2="400" stroke="#475467" strokeWidth="1.5" />
        <line x1="50" y1="300" x2="230" y2="300" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" className="anim-draw" />
        <line x1="230" y1="220" x2="455" y2="220" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" className="anim-draw" />
        <circle cx="230" cy="300" r="8" fill="#ffffff" stroke="#b42318" strokeWidth="3" className="anim-pop" style={{ animationDelay: "0.8s" }} />
        <circle cx="230" cy="220" r="7" fill="#06b6d4" stroke="#ffffff" strokeWidth="2" className="anim-pop" style={{ animationDelay: "1.2s" }} />
        <text x="520" y="330" fill="#475467" fontSize="18" fontStyle="italic">
          x
        </text>
        <text x="152" y="36" fill="#475467" fontSize="18" fontStyle="italic">
          y
        </text>
        <text x="248" y="292" fill="#b42318" fontSize="17" fontWeight="bold">
          salto em x = 1
        </text>
      </svg>
      <figcaption className="mt-4 text-center text-texto-secundario">
        Descontinuidade de salto: pela esquerda a função vai para 1, pela
        direita para 3. Não dá para desenhar sem tirar o lápis do papel.
      </figcaption>
    </figure>
  );
}

export default function ContinuidadePage() {
  return (
    <ProtecaoAula aulaId="continuidade">
    <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Continuidade</span>
      </nav>

      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Aula 3 · Cálculo
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Continuidade: desenhar sem tirar o lápis do papel
        </h1>

        <div className="mt-8 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula, você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Entender continuidade com a imagem do lápis no papel;</li>
            <li>Aplicar as três condições em um ponto;</li>
            <li>Reconhecer buraco, salto e assíntota no gráfico.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> a Aula 2
            (Limites), incluindo limites laterais.
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: sem buracos, sem saltos
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Uma função é <strong className="text-texto">contínua</strong> em
            um ponto quando o gráfico passa por ali sem interrupção: dá para
            desenhar sem tirar o lápis do papel. Na linguagem da Aula 2, isso
            vira três condições que precisam valer ao mesmo tempo:
          </p>

          <ol className="mt-6 space-y-3">
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">1. A função existe no ponto:</strong>{" "}
              f(a) está definido — há um ponto desenhado ali.
            </li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">2. O limite existe:</strong> os
              limites laterais concordam quando x → a.
            </li>
            <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
              <strong className="text-texto">3. Eles são iguais:</strong> o
              limite é exatamente f(a) — para onde a função vai é onde ela
              está.
            </li>
          </ol>

          <p className="mt-6 text-lg leading-relaxed text-texto-secundario">
            Se alguma condição falhar, há uma{" "}
            <strong className="text-texto">descontinuidade</strong> — e o
            jeito que ela falha diz o tipo: <strong className="text-texto">buraco</strong>{" "}
            (removível, como o da Aula 2),{" "}
            <strong className="text-texto">salto</strong> (laterais
            diferentes) ou <strong className="text-texto">infinita</strong>{" "}
            (a função dispara para cima ou para baixo, formando uma
            assíntota, como 1/x perto de 0).
          </p>
        </section>

        <section aria-labelledby="exemplo" className="mt-12">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: o buraco da Aula 2, revisitado
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Volte à função f(x) = (x² − 1)/(x − 1). Em x = 1: a condição 1
            falha, porque f(1) não existe (0/0). A condição 2 vale, porque o
            limite é 2. Como a primeira já falhou, f{" "}
            <strong className="text-texto">não é contínua em x = 1</strong> —
            é uma descontinuidade removível, um buraco no gráfico.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            Agora compare com g(x) = x + 1 em x = 1: g(1) = 2 existe, o
            limite é 2, e são iguais. As três condições valem, então g é
            contínua em x = 1 — na verdade, em todos os pontos. O gráfico de
            g é a mesma reta da Aula 2, só que sem o buraco.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            E quando os laterais discordam, aparece o salto:
          </p>

          <JumpGraph />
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
            Continuidade vem logo depois dos limites em todos os clássicos.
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
              norte-americana. São Paulo: Cengage, 2017. — Continuidade
              tratada logo após os limites, com a abordagem visual que virou
              referência.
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
          <p className="mt-3 leading-relaxed text-texto-secundario">Dez questões com feedback imediato e explicação de cada resposta, pra fixar as três condições.</p>
          <Link href="/aprender/continuidade/atividades" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover">Começar as atividades</Link>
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
      <BarraLateral atual="continuidade" />
    </article>
    </ProtecaoAula>
  );
}
