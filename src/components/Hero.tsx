import { Fish, Leaf, ChefHat, ArrowRight } from "lucide-react";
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
            <Fish aria-hidden="true" />
          </span>
          <div>
            <strong>Peixes frescos</strong>
          </div>
        </div>
        <div className="feature">
          <span className="feature__icon">
            <Leaf aria-hidden="true" />
          </span>
          <div>
            <strong>Ingredientes premium</strong>
          </div>
        </div>
        <div className="feature">
          <span className="feature__icon">
            <ChefHat aria-hidden="true" />
          </span>
          <div>
            <strong>Chefs especializados</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
