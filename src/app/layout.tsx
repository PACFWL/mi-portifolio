import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfólio de Pablo",
  description: "Desenvolvedor Full Stack apaixonado por criar experiências digitais incríveis.",
  authors: [{ name: "Pablo" }],
  keywords: ["portfólio", "desenvolvedor", "full stack", "next.js", "react"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}