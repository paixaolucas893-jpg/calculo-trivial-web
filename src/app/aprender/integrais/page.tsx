import type { Metadata } from "next";
import Link from "next/link";
import ProtecaoAula from "@/components/progresso/ProtecaoAula";
import BarraLateral from "@/components/layout/BarraLateral";

export const metadata: Metadata = {
  title: "Integrais: a área sob a curva",
  description:
    "Aula pública e gratuita de Integrais: área sob a curva, antiderivada, o Teorema Fundamental do Cálculo, exemplo resolvido com gráfico e três exercícios com gabarito. Sem criar conta.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const exercises = [
  {
    title: "Exercício 1 — integral indefinida",
    statement: "Calcule ∫ x³ dx.",
    answer: (
      <>
        <p>
          A regra da potência ao contrário: o expoente aumenta 1 e divide por
          ele: <strong>x⁴/4 + C</strong>.
        </p>
        <p className="mt-2">
          Confira derivando: a derivada de x⁴/4 é 4x³/4 = x³. E o + C fica,
          porque qualquer constante derivada some.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 2 — área com integral definida",
    statement: "Calcule ∫ de 0 a 1 de 2x dx.",
    answer: (
      <>
        <p>
          A antiderivada de 2x é x². Pelo Teorema Fundamental: F(1) − F(0) =
          1 − 0 = <strong>1</strong>.
        </p>
        <p className="mt-2">
          Geometricamente, é a área do triângulo de base 1 e altura 2 sob a
          reta y = 2x: (1 · 2)/2 = 1. Confere.
        </p>
      </>
    ),
  },
  {
    title: "Exercício 3 — desfazendo a derivada",
    statement: "Qual função tem derivada igual a 3x²?",
    answer: (
      <>
        <p>
          <strong>x³ + C</strong>, para qualquer constante C — derivando,
          volta 3x².
        </p>
        <p className="mt-2">
          É a leitura da integral como operação inversa: derivada e integral
          se desfazem, a menos da constante.
        </p>
      </>
    ),
  },
];

function AreaGraph() {
  return (
    <figure className="my-8 rounded-2xl border border-borda bg-superficie p-5 sm:p-7">
      <svg
        viewBox="0 0 560 420"
        role="img"
        aria-label="Gráfico da parábola f de x igual a x ao quadrado com a área sob a curva entre 0 e 2 sombreada, representando a integral definida de 0 a 2 de x ao quadrado"
        className="h-auto w-full"
      >
        <defs>
          <pattern
            id="grade-integrais"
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
        <rect width="560" height="420" fill="url(#grade-integrais)" />
        <polygon points="140,340 149,340 158,338 167,336 176,334 185,330 194,326 203,320 212,314 221,308 230,300 239,292 248,282 257,272 266,262 275,250 284,238 293,224 302,210 311,196 320,180 320,340" fill="#06b6d4" opacity="0.25" />
        <line x1="20" y1="340" x2="540" y2="340" stroke="#475467" strokeWidth="1.5" />
        <line x1="140" y1="20" x2="140" y2="400" stroke="#475467" strokeWidth="1.5" />
        <polyline points="50,300 59,308 68,314 77,320 86,326 95,330 104,334 113,336 122,338 131,340 140,340 149,340 158,338 167,336 176,334 185,330 194,326 203,320 212,314 221,308 230,300 239,292 248,282 257,272 266,262 275,250 284,238 293,224 302,210 311,196 320,180 329,164 338,146" fill="none" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" className="anim-draw" />
        <line x1="320" y1="180" x2="320" y2="340" stroke="#b42318" strokeWidth="2" strokeDasharray="6 5" />
        <text x="520" y="330" fill="#475467" fontSize="18" fontStyle="italic">
          x
        </text>
        <text x="152" y="36" fill="#475467" fontSize="18" fontStyle="italic">
          y
        </text>
        <text x="60" y="160" fill="#4f46e5" fontSize="20" fontWeight="bold">
          f(x) = x²
        </text>
        <text x="215" y="318" fill="#0e7490" fontSize="17" fontWeight="bold">
          área = 8/3
        </text>
        <text x="314" y="362" fill="#475467" fontSize="16">
          2
        </text>
      </svg>
      <figcaption className="mt-4 text-center text-texto-secundario">
        A integral definida de 0 a 2 de x² é a área sombreada sob a parábola:
        8/3.
      </figcaption>
    </figure>
  );
}

export default function IntegraisPage() {
  return (
    <ProtecaoAula aulaId="integrais">
    <article className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16">
      <div className="min-w-0">
      <nav aria-label="Você está aqui" className="text-sm text-texto-secundario">
        <Link href="/aprender" className="font-medium text-primaria hover:underline">
          Aprender
        </Link>{" "}
        <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">Integrais</span>
      </nav>

      <div className="mt-8 max-w-[68ch]">
        <p className="font-medium uppercase tracking-[0.18em] text-primaria">
          Aula 5 · Cálculo
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
          Integrais: a área sob a curva
        </h1>

        <div className="mt-8 rounded-2xl border border-borda bg-superficie p-6">
          <h2 className="text-xl font-bold text-texto">Nesta aula, você vai</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-texto-secundario">
            <li>Entender a integral como área sob a curva;</li>
            <li>Desfazer derivadas com a antiderivada e o + C;</li>
            <li>Usar o Teorema Fundamental do Cálculo.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Pré-requisitos:</strong> a Aula 4
            (Derivadas), incluindo a regra da potência.
          </p>
        </div>

        <section aria-labelledby="conceito" className="mt-12">
          <h2 id="conceito" className="text-3xl font-bold tracking-tight text-texto">
            O conceito: somar infinitas fatias fininhas
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Como medir a área sob uma curva, se ela não é um retângulo nem um
            triângulo? A ideia da <strong className="text-texto">integral</strong>{" "}
            é fatiar a região em retângulos bem fininhos, somar as áreas e
            deixar as fatias ficarem infinitamente finas — outro limite, como
            o da Aula 2, trabalhando a nosso favor.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            A notação é <strong className="text-texto">∫ de a até b de f(x) dx</strong>:
            o símbolo ∫ é um S alongado, de “soma”. Essa é a integral{" "}
            <em>definida</em>, que resulta em um número: a área. Já a integral{" "}
            <em>indefinida</em>, ∫ f(x) dx, é a{" "}
            <strong className="text-texto">antiderivada</strong>: a função
            cuja derivada é f(x) — sempre acompanhada do famoso{" "}
            <strong className="text-texto">+ C</strong>, porque qualquer
            constante some ao derivar.
          </p>

          <div aria-hidden="true" className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-borda bg-superficie p-6 text-center">
            <span className="anim-machine-in rounded-xl bg-fundo px-4 py-3 font-bold text-texto">∫ x² dx</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="rounded-xl bg-profundo px-5 py-3 font-bold text-ciano">antiderivada</span>
            <span className="text-2xl text-primaria">→</span>
            <span className="anim-machine-out rounded-xl bg-fundo px-4 py-3 font-bold text-texto">x³/3 + C</span>
          </div>

          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            A ponte entre as duas é o{" "}
            <strong className="text-texto">
              Teorema Fundamental do Cálculo
            </strong>
            : se F é uma antiderivada de f, então a integral definida de a
            até b é F(b) − F(a). É ele que transforma “somar infinitas
            fatias” em uma conta de dois passos — e que liga derivada e
            integral como operações inversas.
          </p>
        </section>

        <section aria-labelledby="exemplo" className="mt-12">
          <h2 id="exemplo" className="text-3xl font-bold tracking-tight text-texto">
            Exemplo resolvido: a área sob a parábola
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
            Quanto vale ∫ de 0 a 2 de x² dx? Primeiro a antiderivada, pela
            regra da potência ao contrário: F(x) = x³/3. Depois o Teorema
            Fundamental: F(2) − F(0) = 8/3 − 0 ={" "}
            <strong className="text-texto">8/3</strong>, aproximadamente 2,67.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
            Faz sentido geometricamente: a região sob a parábola entre 0 e 2
            cabe no retângulo de base 2 e altura 4 (área 8), ocupando um
            terço dele — exatamente 8/3.
          </p>

          <AreaGraph />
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
          <p className="mt-3 leading-relaxed text-texto-secundario">Dez questões com feedback imediato e explicação de cada resposta, pra fixar antiderivada e Teorema Fundamental.</p>
          <Link href="/aprender/integrais/atividades" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover">Começar as atividades</Link>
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
      <BarraLateral atual="integrais" />
    </article>
    </ProtecaoAula>
  );
}
