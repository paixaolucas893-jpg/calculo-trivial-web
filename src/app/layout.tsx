import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import EfeitosGlobais from "@/components/efeitos/EfeitosGlobais";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://calculo-trivial-web.vercel.app"),
  verification: {
    google: "IlH_MVEM1kIP6d7THJ_LnW0rW0yTV5QPYEKSlDEetHQ",
  },
  title: {
    default: "Cálculo Trivial — Domine o cálculo. Evolua além.",
    template: "%s | Cálculo Trivial",
  },
  description:
    "Conheça o aplicativo Cálculo Trivial e aprenda matemática no navegador, com aulas públicas e sem precisar criar conta.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Cálculo Trivial",
    title: "Cálculo Trivial — Domine o cálculo. Evolua além.",
    description:
      "Conheça o aplicativo Cálculo Trivial e aprenda matemática no navegador, com aulas públicas e sem precisar criar conta.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${roboto.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-superficie focus:px-4 focus:py-3 focus:font-medium focus:text-primaria"
        >
          Pular para o conteúdo
        </a>
        <EfeitosGlobais />
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
