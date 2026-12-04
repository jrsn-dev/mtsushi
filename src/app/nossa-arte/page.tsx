import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import About from "@/components/About";
import "../globals.css";
import "../cardapio/catalog.css";

export const metadata: Metadata = {
  title: "Nossa história | MT Sushi Arte",
  description: "Conheça a história da MT Sushi Arte e a união entre a tradição japonesa e as criações da casa.",
};

export default function NossaArtePage() {
  return (
    <main className="catalog-page">
      <header className="catalog-top">
        <nav className="catalog-nav" aria-label="Navegação principal">
          <a href="/"><ArrowLeft aria-hidden="true" /> Início</a>
          <a href="/cardapio">Cardápio</a>
          <a className="catalog-nav-current" href="/nossa-arte" aria-current="page">História</a>
        </nav>
      </header>
      <About />
    </main>
  );
}
