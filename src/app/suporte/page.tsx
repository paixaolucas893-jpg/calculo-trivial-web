import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Suporte",
  description:
    "Fale com o suporte do Cálculo Trivial por e-mail: dúvidas, problemas no aplicativo, sugestões e correções nas aulas.",
};

const EMAIL_SUPORTE = "suporte.calculotrivial@gmail.com";
const LINK_EMAIL = `mailto:${EMAIL_SUPORTE}?subject=${encodeURIComponent(
  "Suporte Cálculo Trivial",
)}`;
const LINK_PLAY =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

export default function SuportePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-12 sm:py-20">
      <p className="text-sm font-bold tracking-widest text-[#2563EB]">
        SUPORTE
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-texto sm:text-5xl">
        Como podemos ajudar?
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-texto-secundario">
        Dúvida sobre o aplicativo, problema ao usar, sugestão de melhoria ou
        algum erro numa aula? Fale com a gente por e-mail — é o canal direto
        com quem faz o Cálculo Trivial.
      </p>

      <section
        aria-labelledby="falar-por-email"
        className="mt-10 rounded-2xl border border-borda bg-superficie p-6 shadow-sm sm:p-8"
      >
        <h2
          id="falar-por-email"
          className="text-2xl font-bold tracking-tight text-texto"
        >
          Falar por e-mail
        </h2>
        <p className="mt-3 leading-relaxed text-texto-secundario">
          Toque no botão para abrir seu aplicativo de e-mail já com o
          endereço e o assunto preenchidos:
        </p>
        <a
          href={LINK_EMAIL}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#2563EB] px-6 py-3 font-bold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          Enviar e-mail para o suporte
        </a>
        <p className="mt-5 leading-relaxed text-texto-secundario">
          Prefere escrever do seu jeito? O endereço é{" "}
          <a
            href={LINK_EMAIL}
            className="font-bold text-[#2563EB] underline underline-offset-4"
          >
            {EMAIL_SUPORTE}
          </a>
          .
        </p>
      </section>

      <section aria-labelledby="antes-de-enviar" className="mt-12">
        <h2
          id="antes-de-enviar"
          className="text-3xl font-bold tracking-tight text-texto"
        >
          Antes de enviar, inclua se puder
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-texto-secundario">
          Quanto mais contexto, mais rápido a gente entende e resolve:
        </p>
        <ul className="mt-6 space-y-4">
          <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Um assunto claro</strong> — por
            exemplo: “Erro ao abrir a aula”, “Dúvida sobre a conta” ou
            “Sugestão de exercício”.
          </li>
          <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
            <strong className="text-texto">A versão do aplicativo</strong> —
            fica nas configurações do app ou na página dele na Google Play.
          </li>
          <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
            <strong className="text-texto">O modelo do seu celular</strong> —
            ajuda a reproduzir o problema do mesmo jeito que acontece com
            você.
          </li>
          <li className="rounded-2xl border border-borda bg-superficie p-5 leading-relaxed text-texto-secundario">
            <strong className="text-texto">Uma captura de tela</strong> — se
            for um erro, a imagem da tela vale mais que mil palavras.
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="outros-caminhos"
        className="mt-12 rounded-2xl bg-[#07111F] p-6 text-[#E6EDF7] sm:p-8"
      >
        <h2
          id="outros-caminhos"
          className="text-2xl font-bold tracking-tight"
        >
          Outros caminhos
        </h2>
        <p className="mt-3 leading-relaxed text-[#A8B8CC]">
          Ainda não tem o aplicativo, ou quer estudar agora mesmo pelo
          navegador?
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={LINK_PLAY}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#2563EB] px-6 py-3 font-bold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Baixar na Google Play
          </a>
          <Link
            href="/aprender/funcoes"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#A8B8CC] px-6 py-3 font-bold text-[#E6EDF7] transition-colors hover:bg-white/10"
          >
            Experimentar a aula de Funções
          </Link>
        </div>
      </section>
    </div>
  );
}
