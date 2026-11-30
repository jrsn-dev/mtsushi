import { ArrowRight } from "lucide-react";
export default function Hero() {
  return (
    <section className="section hero" id="inicio">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__inner section__inner">
        <h1 className="hero__title">
          <span className="line">
            <span>
              Sushi é <em>arte</em>,
            </span>
          </span>
          <span className="line">
            <span>
              sabor é <em>ritual</em>.
            </span>
          </span>
        </h1>

        <p className="hero__lead hero-fade">
          Peixes selecionados, técnica japonesa e um olhar contemporâneo. Cada peça
          é criada à mão.
        </p>

        <div className="hero__actions hero-fade">
          <a className="btn btn--red" href="/cardapio">
            Explorar o cardápio{" "}
            <span className="btn__arrow" aria-hidden="true">
              <ArrowRight aria-hidden="true" size="1em" style={{ display: "inline-block", verticalAlign: "-0.1em" }} />
            </span>
          </a>
          <a className="btn btn--ghost" href="#contato">
            Falar com a casa
          </a>
        </div>

      </div>

      <img
        className="hero__platter"
        src="/assets/img/hero-sushi-platter.webp"
        alt="Combinado de nigiri, sashimi e maki servido sobre pedra escura"
        width={1200}
        height={800}
        fetchPriority="high"
        decoding="async"
      />

      <div className="hero__features hero-fade">
        <div className="feature">
          <span className="feature__icon">
            <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M77 28C63 13 50 13 37 22 26 30 15 31 4 23c5 8 14 11 23 11 15 0 22 12 37 7 6-2 10-5 13-8l-5-2z" />
              <path className="feature__icon-accent" d="M4 23c15 9 27-2 39-8 10-5 17-5 24 1M32 10c11-6 22-4 30 3M24 35C15 38 9 44 7 50c12-9 18-11 31-10M25 51c9-6 18-8 26-8" />
              <circle cx="66" cy="27" r="1.6" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <div>
            <strong>Peixes frescos</strong>
          </div>
        </div>
        <div className="feature">
          <span className="feature__icon">
            <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path className="feature__icon-accent" d="m24 48-5-2 2-5-6-1 3-6-6-2 5-6-3-5 7-1 1-7 6 2 4-7 4 4 6-8 4 5 7-6-1 8 8-3-4 8 6 1-5 6 4 4-7 3 2 5-7 1 1 6-8-1-3 6-8-2" />
              <path d="M20 53c10-16 20-29 34-41M30 40l-3-14m9 6-1-13m7 7 11-3M31 40l14-2" />
              <ellipse cx="56" cy="49" rx="2" ry="3.5" transform="rotate(-29 56 49)" fill="currentColor" stroke="none" />
              <ellipse cx="64" cy="43" rx="2" ry="3.5" transform="rotate(33 64 43)" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <div>
            <strong>Ingredientes premium</strong>
          </div>
        </div>
        <div className="feature">
          <span className="feature__icon">
            <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path className="feature__icon-accent" d="M27 24c-10-2-11-14-2-17 3-1 6-1 9 1 3-8 15-8 19 0 9-4 16 3 13 10-1 3-4 5-8 6" />
              <path d="M27 23v13h31V23M27 29c10-3 21-3 31 0m-22-6-4-9m12 8v-10m7 10 5-8M14 40l56 14m-56 0 56-14" />
              <path className="feature__icon-accent" d="m14 40 8 2m48-2-8 2" />
            </svg>
          </span>
          <div>
            <strong>Chefs especializados</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
