import type { Metadata, Viewport } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Catálogo Exclusivo — Moda Masculina & Feminina | Pedido no WhatsApp",
  description:
    "Catálogo online de moda masculina e feminina. Escolha tamanho, cor e envie seu pedido pronto para a atendente no WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${jakarta.variable} motion-safe:scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col selection:bg-[var(--ct-crimson)] selection:text-white">
        <a
          href="#catalogo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[var(--ct-dark)] focus:text-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium"
        >
          Ir direto para o catálogo
        </a>
        {children}
      </body>
    </html>
  );
}
