import Link from "next/link";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

export default function Footer() {
  return (
    <footer className="bg-profundo text-texto-claro">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold">Cálculo Trivial</p>
          <p className="mt-2 max-w-sm leading-relaxed text-texto-claro-secundario">
            Domine o cálculo. Evolua além.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <p className="font-medium">Navegação</p>
          <ul className="mt-3 space-y-1">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-12 items-center text-texto-claro-secundario transition-colors hover:text-ciano"
              >
                Início
              </Link>
            </li>
            <li>
              <Link
                href="/aprender"
                className="inline-flex min-h-12 items-center text-texto-claro-secundario transition-colors hover:text-ciano"
              >
                Aprender
              </Link>
            </li>
            <li>
              <Link
                href="/suporte"
                className="inline-flex min-h-12 items-center text-texto-claro-secundario transition-colors hover:text-ciano"
              >
                Suporte
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-medium">Aplicativo e suporte</p>
          <ul className="mt-3 space-y-1">
            <li>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center text-texto-claro-secundario transition-colors hover:text-ciano"
              >
                Baixar na Google Play
              </a>
            </li>
            <li>
              <a
                href="https://calculo-trivial-app-646bb.web.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center text-texto-claro-secundario transition-colors hover:text-ciano"
              >
                Privacidade
              </a>
            </li>
            <li>
              <a
                href="mailto:suporte.calculotrivial@gmail.com"
                className="inline-flex min-h-12 items-center break-all text-texto-claro-secundario transition-colors hover:text-ciano"
              >
                suporte.calculotrivial@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1120px] px-4 py-5 text-sm text-texto-claro-secundario sm:px-6">
          © Cálculo Trivial. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
