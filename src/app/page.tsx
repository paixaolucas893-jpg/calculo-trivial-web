import Link from "next/link";
import PainelProgresso from "@/components/progresso/PainelProgresso";
import StatusAula from "@/components/progresso/StatusAula";
import {
  Contadores,
  FormulaDigitando,
  Revelar,
} from "@/components/efeitos/Efeitos";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const highlights = [
  {
    title: "Aulas públicas, sem conta",
    description:
      "Dez aulas gratuitas no navegador, do pré-cálculo às aplicações da derivada: gráfico, exemplo resolvido, exercícios com gabarito e atividades interativas.",
    href: "/aprender",
    action: "Ver as aulas",
  },
  {
    title: "Aplicativo Android",
    description:
      "Leve o Cálculo Trivial no celular e continue estudando onde estiver, pela Google Play.",
    href: GOOGLE_PLAY_URL,
    action: "Baixar na Google Play",
    external: true,
  },
  {
    title: "Suporte direto",
    description:
      "Dúvida, problema ou sugestão? Fale com a gente pelo e-mail de suporte.",
    href: "/suporte",
    action: "Ir para o suporte",
  },
];

const trail = [
  {
    step: "Aula 1 · Pré-cálculo",
    title: "Funções",
    description: "A máquina de transformar números: conceito, notação f(x), tabela e gráfico.",
    id: "funcoes" as const,
    formula: "f(x) = 2x + 1",
    href: "/aprender/funcoes",
  },
  {
    step: "Pré-cálculo · Complemento",
    title: "Função afim e quadrática",
    description: "Reta e parábola: inclinação, intercepto, raízes e vértice.",
    id: "funcao-afim-e-quadratica" as const,
    formula: "f(x) = ax² + bx + c",
    href: "/aprender/funcao-afim-e-quadratica",
  },
  {
    step: "Pré-cálculo · Complemento",
    title: "Exponencial e logaritmo",
    description: "Crescimento que acelera: a^x, logaritmo como expoente e suas propriedades.",
    id: "exponencial-e-logaritmo" as const,
    formula: "log₂ 8 = 3",
    href: "/aprender/exponencial-e-logaritmo",
  },
  {
    step: "Pré-cálculo · Complemento",
    title: "Trigonometria",
    description: "Seno, cosseno e o círculo: a matemática das ondas.",
    id: "trigonometria" as const,
    formula: "sen²x + cos²x = 1",
    href: "/aprender/trigonometria",
  },
  {
    step: "Aula 2 · Cálculo",
    title: "Limites",
    description: "Para onde a função está indo: aproximação, laterais e o buraco no gráfico.",
    id: "limites" as const,
    formula: "lim (x→1) f(x) = 2",
    href: "/aprender/limites",
  },
  {
    step: "Aula 3 · Cálculo",
    title: "Continuidade",
    description: "Desenhar sem tirar o lápis do papel: as três condições e os tipos de descontinuidade.",
    id: "continuidade" as const,
    formula: "lim = f(a)",
    href: "/aprender/continuidade",
  },
  {
    step: "Aula 4 · Cálculo",
    title: "Derivadas",
    description: "A velocidade da mudança: reta tangente e a regra da potência.",
    id: "derivadas" as const,
    formula: "f′(x) = 2x",
    href: "/aprender/derivadas",
  },
  {
    step: "Aula 5 · Cálculo",
    title: "Integrais",
    description: "A área sob a curva: antiderivada, o + C e o Teorema Fundamental.",
    id: "integrais" as const,
    formula: "∫ x² dx = x³/3 + C",
    href: "/aprender/integrais",
  },
  {
    step: "Aula 6 · Cálculo",
    title: "Aplicações da derivada",
    description: "Máximos, mínimos e otimização: onde a função vira.",
    id: "aplicacoes-da-derivada" as const,
    formula: "f′(x) = 0",
    href: "/aprender/aplicacoes-da-derivada",
  },
  {
    step: "Aula 7 · Cálculo",
    title: "Aplicações da integral",
    description: "Área entre curvas, volume de revolução e valor médio.",
    id: "aplicacoes-da-integral" as const,
    formula: "V = π∫f(x)²dx",
    href: "/aprender/aplicacoes-da-integral",
  },
];

function FunctionGraph() {
  return (
    <figure className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
      <svg
        viewBox="0 0 520 400"
        role="img"
        aria-label="Gráfico da função f de x igual a x ao quadrado, uma parábola com vértice na origem"
        className="h-auto w-full"
      >
        <defs>
          <pattern
            id="grade"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(230,237,247,0.10)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="520" height="400" fill="url(#grade)" />
        <line x1="40" y1="340" x2="500" y2="340" stroke="#a8b8cc" strokeWidth="1.5" />
        <line x1="260" y1="20" x2="260" y2="380" stroke="#a8b8cc" strokeWidth="1.5" />
        <path
          d="M 70 40 Q 260 640 450 40"
          fill="none"
          stroke="#06b6d4"
          strokeWidth="4"
          strokeLinecap="round"
          className="anim-draw"
        />
        <circle r="7" fill="#ffffff" stroke="#06b6d4" strokeWidth="3">
          <animateMotion dur="5s" repeatCount="indefinite" path="M 70 40 Q 260 640 450 40" />
        </circle>
        <circle cx="260" cy="340" r="6" fill="#4f46e5" stroke="#e6edf7" strokeWidth="2" />
        <circle cx="340" cy="250" r="5" fill="#06b6d4" />
        <circle cx="180" cy="250" r="5" fill="#06b6d4" />
        <text x="478" y="330" fill="#a8b8cc" fontSize="18" fontStyle="italic">
          x
        </text>
        <text x="272" y="36" fill="#a8b8cc" fontSize="18" fontStyle="italic">
          y
        </text>
      </svg>
      <figcaption className="mt-4 text-center text-lg text-texto-claro-secundario">
        <span className="font-medium text-ciano">f(x) = x²</span> — toda
        função conta uma história no gráfico.
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-profundo text-texto-claro">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
          <span className="anim-float absolute right-[6%] top-10 text-6xl font-bold text-ciano/45">∫</span>
          <span className="anim-float absolute right-[22%] top-32 text-3xl font-bold text-ciano/45 [animation-delay:1s]">π</span>
          <span className="anim-float absolute bottom-14 right-[10%] text-4xl font-bold text-ciano/45 [animation-delay:2s]">√x</span>
          <span className="anim-float absolute bottom-32 left-[4%] text-3xl font-bold text-destaque/40 [animation-delay:0.5s]">∞</span>
          <span className="anim-float absolute left-[42%] top-8 text-2xl font-bold text-destaque/40 [animation-delay:1.5s]">Σ</span>
        </div>
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="anim-fade-up">
            <p className="font-medium uppercase tracking-[0.18em] text-destaque">
              Matemática no navegador e no Android
            </p>
            <h1 className="mt-5 text-[clamp(2.5rem,6vw,3.75rem)] font-bold leading-[1.08] tracking-tight">
              Domine o cálculo.{" "}
              <span className="text-destaque">Evolua além.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-texto-claro-secundario">
              Conheça o aplicativo Cálculo Trivial e estude pela trilha de
              aulas públicas, sem criar conta: do pré-cálculo às aplicações da derivada,
              com explicação, gráfico, exemplo resolvido e atividades
              interativas.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/aprender"
                className="flex min-h-12 items-center justify-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
              >
                Começar a trilha gratuita
              </Link>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center rounded-xl border border-texto-claro-secundario/50 px-6 font-medium text-texto-claro transition-colors hover:border-ciano hover:text-ciano"
              >
                Baixar na Google Play
              </a>
            </div>
            <FormulaDigitando />
            <Contadores />
          </div>

          <FunctionGraph />
        </div>
      </section>


      <section aria-label="Laboratório e teste diagnóstico" className="bg-fundo">
        <div className="mx-auto max-w-[1280px] px-4 pb-14 sm:px-6 lg:pb-20">
          <Link
            href="/aprender/laboratorio"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-profundo p-6 text-texto-claro transition-transform hover:-translate-y-0.5"
          >
            <span>
              <span className="block text-lg font-bold">
                Laboratório de gráficos interativos
              </span>
              <span className="mt-1 block text-texto-claro-secundario">
                Mexa nos coeficientes e veja a curva, o vértice e a tangente
                mudarem ao vivo.
              </span>
            </span>
            <span className="font-medium text-ciano">Abrir o laboratório →</span>
          </Link>
          <Link
            href="/aprender/diagnostico"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-borda bg-superficie p-6 transition-colors hover:border-primaria"
          >
            <span>
              <span className="block text-lg font-bold text-texto">
                Não sabe por onde começar?
              </span>
              <span className="mt-1 block text-texto-secundario">
                Faça o teste diagnóstico de 20 questões e descubra seu ponto
                de partida na trilha.
              </span>
            </span>
            <span className="font-medium text-primaria">Fazer o teste →</span>
          </Link>
        </div>
      </section>
      <section aria-labelledby="trilha" className="bg-superficie">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-20">
          <div className="mb-10 empty:mb-0">
            <PainelProgresso />
          </div>
          <h2
            id="trilha"
            className="text-3xl font-bold tracking-tight text-texto"
          >
            A trilha de aulas
          </h2>
          <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-texto-secundario">
            Do pré-cálculo ao coração do cálculo 1, uma aula de cada vez —
            cada uma com exemplo resolvido, exercícios com gabarito e
            atividades interativas.
          </p>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trail.map((lesson, indice) => (
              <li key={lesson.href}>
                <Revelar atraso={(indice % 3) * 120}>
                <Link
                  href={lesson.href}
                  className="group flex h-full flex-col rounded-2xl border border-borda bg-fundo p-6 transition-all hover:-translate-y-1 hover:border-primaria hover:shadow-[0_8px_24px_rgba(37,99,235,0.12)]"
                >
                  <span className="text-sm font-medium uppercase tracking-wide text-primaria">
                    {lesson.step}
                  </span>
                  <span className="mt-2 text-xl font-bold text-texto">
                    {lesson.title}
                  </span>
                  <span className="mt-2 flex-1 leading-relaxed text-texto-secundario">
                    {lesson.description}
                  </span>
                  <span className="mt-4">
                    <StatusAula aulaId={lesson.id} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-4 font-mono text-sm text-texto-secundario/60 transition-all group-hover:text-primaria"
                  >
                    {lesson.formula}
                  </span>
                  <span className="mt-2 font-medium text-primaria">
                    Começar a aula →
                  </span>
                </Link>
                </Revelar>
              </li>
            ))}
          </ol>
        </div>
      </section>


      <section aria-labelledby="comecar" className="bg-fundo">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-20">
          <h2
            id="comecar"
            className="text-3xl font-bold tracking-tight text-texto"
          >
            Por onde começar
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="anim-fade-up flex flex-col rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-transform hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold text-texto">{item.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-texto-secundario">
                  {item.description}
                </p>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-12 items-center font-medium text-primaria hover:underline"
                  >
                    {item.action} →
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="mt-5 inline-flex min-h-12 items-center font-medium text-primaria hover:underline"
                  >
                    {item.action} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
