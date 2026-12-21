import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BarraAcessibilidade from "@/components/BarraAcessibilidade";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TuxinhoDev",
  description: "Aprenda transpilação, React com Vite e Next.js com o Tuxinho.",
};

// Aplica as preferências salvas antes da página aparecer, para não piscar
const scriptPreferencias = `try{var p=JSON.parse(localStorage.getItem("tuxinho-acessibilidade")||"{}");var h=document.documentElement;if(p.fonte)h.style.fontSize=p.fonte+"%";if(p.tema)h.dataset.tema=p.tema;if(p.pausado)h.setAttribute("data-pausado","");if(p.cinza)h.setAttribute("data-cinza","");if(p.contraste)h.setAttribute("data-contraste","")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptPreferencias }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        <BarraAcessibilidade />
      </body>
    </html>
  );
}
