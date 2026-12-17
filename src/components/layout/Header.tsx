import Link from "next/link";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.lucaszion01.calculotrivial";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/aprender", label: "Aprender" },
  { href: "/suporte", label: "Suporte" },
];

export default function Header() {
  return (
    <header className="border-b border-borda bg-superficie/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex min-h-12 items-center gap-2.5 text-lg font-bold tracking-tight text-texto"
          aria-label="Cálculo Trivial — página inicial"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primaria text-xl font-bold text-white"
          >
            ∫
          </span>
          Cálculo Trivial
        </Link>

        <nav
          aria-label="Navegação principal"
          className="order-3 w-full sm:order-none sm:ml-auto sm:w-auto"
        >
          <ul className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-12 items-center rounded-lg px-3 font-medium text-texto-secundario transition-colors hover:text-primaria"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Baixar o aplicativo Cálculo Trivial na Google Play (abre em nova aba)"
          className="ml-auto flex min-h-12 items-center rounded-xl bg-primaria px-4 font-medium text-white transition-colors hover:bg-primaria-hover sm:ml-0"
        >
          <span className="sm:hidden">Baixar app</span>
          <span className="hidden sm:inline">Baixar na Google Play</span>
        </a>
      </div>
    </header>
  );
}
