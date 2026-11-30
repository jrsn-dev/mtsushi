import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/menu";

export default function Categories() {
  return (
    <section className="section categories" id="cardapio" aria-labelledby="ritual-title">
      <div className="section__inner">
        <div className="section-head" data-reveal>
          <h2 id="ritual-title">Escolha seu <em>ritual</em></h2>
          <p className="section-head__note">
            Do clássico ao autoral. Tudo é preparado na hora.
          </p>
        </div>

        <div className="cat-grid">
          {categories.map((category) => (
            <a
              key={category.filter}
              className="cat-card"
              href={`/cardapio?categoria=${encodeURIComponent(category.filter)}`}
            >
              <img
                className="cat-card__photo"
                src={`/assets/img/categories/${category.filter}.webp`}
                width={288}
                height={240}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="cat-card__caption">
                <span className="cat-card__title">{category.title}</span>
                <ArrowRight aria-hidden="true" size={17} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
