import type { Metadata } from "next";
import Link from "next/link";
import BuscaAulas from "@/components/busca/BuscaAulas";
import PainelProgresso from "@/components/progresso/PainelProgresso";
import StatusAula from "@/components/progresso/StatusAula";

export const metadata: Metadata = {
  title: "Aprender",
  description:
    "Aulas públicas de matemática do Cálculo Trivial, direto no navegador e sem precisar criar conta. Comece pela aula de Funções e siga para Limites.",
};

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

export default function AprenderPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-20">
      <p className="font-medium uppercase tracking-[0.18em] text-primaria">
        Aulas públicas
      </p>
      <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-texto">
        Aprenda matemática no navegador
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-texto-secundario">
        Sem criar conta e sem instalar nada: cada aula traz a explicação, um
        exemplo resolvido passo a passo e exercícios com gabarito pra você
        conferir depois de tentar.
      </p>

      <div className="mt-10 empty:mt-0">
        <PainelProgresso />
      </div>

      <div className="mt-8">
        <BuscaAulas />
      </div>

      <Link
        href="/aprender/laboratorio"
        className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-profundo p-6 text-texto-claro transition-colors hover:bg-primaria-hover"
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
            Faça o teste diagnóstico de 20 questões e descubra seu ponto de
            partida na trilha.
          </span>
        </span>
        <span className="font-medium text-primaria">Fazer o teste →</span>
      </Link>

      <article className="mt-12 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Aula 1 · Nível introdutório
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Funções: a regra que transforma entrada em saída
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            O que é uma função, como ler a notação f(x) sem medo e como o
            gráfico conta a história da regra. É a base de praticamente tudo
            que vem depois no cálculo.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Conceito e notação, sem jargão desnecessário</li>
            <li>✓ Exemplo resolvido com tabela e gráfico</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="funcoes" />
          </p>
          <Link
            href="/aprender/funcoes"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/funcoes/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">f(x) = 2x + 1</p>
            <p className="mt-3 text-texto-claro-secundario">
              Entra um número, sai outro — sempre pela mesma regra.
            </p>
          </div>
        </div>
      </article>

      <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Aula 2 · Cálculo
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Limites: para onde a função está indo
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            A porta de entrada do cálculo: o que acontece perto de um ponto,
            mesmo quando a função nem existe nele. Limites laterais, o caso
            clássico do 0/0 e a regra de ouro dos dois lados.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Ideia de aproximação, sem decoreba</li>
            <li>✓ Exemplo resolvido com tabela e gráfico</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="limites" />
          </p>
          <Link
            href="/aprender/limites"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/limites/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">lim (x → 1) f(x) = 2</p>
            <p className="mt-3 text-texto-claro-secundario">
              Chegar perto já conta — nem precisa chegar.
            </p>
          </div>
        </div>
      </article>

      <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Aula 3 · Cálculo
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Continuidade: desenhar sem tirar o lápis do papel
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            As três condições para uma função ser contínua em um ponto e os
            três jeitos de ela falhar: buraco, salto e assíntota.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ As três condições, sem decoreba</li>
            <li>✓ Exemplo resolvido com gráfico do salto</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="continuidade" />
          </p>
          <Link
            href="/aprender/continuidade"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/continuidade/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">lim = f(a)</p>
            <p className="mt-3 text-texto-claro-secundario">
              Para onde a função vai é onde ela está.
            </p>
          </div>
        </div>
      </article>

      <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Aula 4 · Cálculo
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Derivadas: a velocidade da mudança
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            Taxa instantânea de variação, reta tangente e a regra da
            potência — o coração do cálculo, construído sobre os limites.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Derivada como velocidade instantânea</li>
            <li>✓ Exemplo resolvido com gráfico da tangente</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="derivadas" />
          </p>
          <Link
            href="/aprender/derivadas"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/derivadas/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">f&apos;(x) = 2x</p>
            <p className="mt-3 text-texto-claro-secundario">
              A inclinação da tangente, em cada ponto.
            </p>
          </div>
        </div>
      </article>

      <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Aula 5 · Cálculo
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Integrais: a área sob a curva
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            Somar infinitas fatias fininhas, desfazer derivadas e o Teorema
            Fundamental do Cálculo ligando os dois mundos.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Integral como área sob a curva</li>
            <li>✓ Exemplo resolvido com gráfico sombreado</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="integrais" />
          </p>
          <Link
            href="/aprender/integrais"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/integrais/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">∫ x² dx = x³/3 + C</p>
            <p className="mt-3 text-texto-claro-secundario">
              A antiderivada, com o famoso + C.
            </p>
          </div>
        </div>
      </article>

        <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Aula 6 · Cálculo
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Aplicações da derivada: onde a função vira
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            Crescimento, decrescimento, pontos críticos e otimização: a derivada resolvendo problemas de maior e menor valor.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>Máximos, mínimos e otimização com f′(x) = 0.</li>
            <li>✓ Exemplo resolvido de lucro máximo</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="aplicacoes-da-derivada" />
          </p>
          <Link
            href="/aprender/aplicacoes-da-derivada"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/aplicacoes-da-derivada/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">f′(x) = 0</p>
            <p className="mt-3 text-texto-claro-secundario">
              Onde a tangente fica horizontal: máximo ou mínimo.
            </p>
          </div>
        </div>
      </article>

        <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Aula 7 · Cálculo
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Aplicações da integral: somar para medir
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">Área entre curvas, volume de sólido de revolução e valor médio: a integral medindo o mundo.</p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Área entre curvas e volume com π∫f(x)²dx</li>
            <li>✓ Exemplo resolvido de lucro máximo</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="aplicacoes-da-integral" />
          </p>
          <Link
            href="/aprender/aplicacoes-da-integral"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/aplicacoes-da-integral/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">V = π∫f(x)²dx</p>
            <p className="mt-3 text-texto-claro-secundario">Fatias que viram discos.</p>
          </div>
        </div>
      </article>

      <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Pré-cálculo · Complemento da Aula 1
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Função afim e quadrática: reta e parábola
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            Inclinação e intercepto da reta, raízes e vértice da parábola —
            a base que o cálculo usa o tempo todo.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Reta: inclinação e intercepto</li>
            <li>✓ Exemplo resolvido com gráfico da parábola</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="funcao-afim-e-quadratica" />
          </p>
          <Link
            href="/aprender/funcao-afim-e-quadratica"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/funcao-afim-e-quadratica/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">f(x) = ax² + bx + c</p>
            <p className="mt-3 text-texto-claro-secundario">
              A parábola, com raízes e vértice.
            </p>
          </div>
        </div>
      </article>

      <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Pré-cálculo · Complemento
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Exponencial e logaritmo: crescimento que acelera
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">
            A função a^x, o logaritmo como expoente e as propriedades que
            transformam produto em soma.
          </p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Crescimento e decaimento exponencial</li>
            <li>✓ Exemplo resolvido com gráfico</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="exponencial-e-logaritmo" />
          </p>
          <Link
            href="/aprender/exponencial-e-logaritmo"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/exponencial-e-logaritmo/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">log₂ 8 = 3</p>
            <p className="mt-3 text-texto-claro-secundario">
              Porque 2³ = 8. Logaritmo é o expoente.
            </p>
          </div>
        </div>
      </article>

        <article className="mt-10 grid gap-8 rounded-2xl border border-borda bg-superficie p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primaria">
            Pré-cálculo · Complemento
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-texto">
            Trigonometria: a matemática das ondas
          </h2>
          <p className="mt-4 leading-relaxed text-texto-secundario">Seno, cosseno e tangente no círculo trigonométrico, ângulos notáveis e a identidade sen²x + cos²x = 1.</p>
          <ul className="mt-5 space-y-2 text-texto-secundario">
            <li>✓ Ângulos notáveis e radianos sem mistério</li>
            <li>✓ Exemplo resolvido com gráfico</li>
            <li>✓ Três exercícios com gabarito revelável</li>
            <li>✓ Atividades interativas com feedback imediato</li>
          </ul>
          <p className="mt-5">
            <StatusAula aulaId="trigonometria" />
          </p>
          <Link
            href="/aprender/trigonometria"
            className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-primaria px-6 font-medium text-white transition-colors hover:bg-primaria-hover"
          >
            Começar a aula
          </Link>
          <Link
            href="/aprender/trigonometria/atividades"
            className="ml-3 mt-7 inline-flex min-h-12 items-center rounded-xl border border-primaria px-6 font-medium text-primaria transition-colors hover:bg-primaria hover:text-white"
          >
            Fazer atividades
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center rounded-2xl bg-profundo p-6 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-destaque">sen 30° = 1/2</p>
            <p className="mt-3 text-texto-claro-secundario">O menor dos ângulos notáveis.</p>
          </div>
        </div>
      </article>


      <div className="mt-10 rounded-2xl border border-borda bg-superficie p-6 sm:p-8">
        <h2 className="text-2xl font-bold tracking-tight text-texto">
          Novas aulas a caminho
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-texto-secundario">
          Estamos preparando as próximas aulas públicas. Enquanto isso, você
          pode continuar estudando pelo aplicativo Cálculo Trivial no
          Android.
        </p>
        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 items-center font-medium text-primaria hover:underline"
        >
          Baixar na Google Play →
        </a>
      </div>
    </div>
  );
}
