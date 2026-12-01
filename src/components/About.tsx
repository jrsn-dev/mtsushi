import { ArrowRight } from "lucide-react";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="arte" className={styles.section} aria-labelledby="arte-title">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.brand}>MTSUSHI ARTE <span>—</span> 12 anos de história</p>
          <h2 id="arte-title">Tradição que se sente.<br /><em>Arte</em> que se prova.</h2>
          <p className={styles.description}>Mais que sushi, uma experiência japonesa autêntica, com ingredientes selecionados e preparo artesanal.</p>
        </div>

        <img
          className={styles.food}
          src="/images/tradicao-sushi.png"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
        />

        <details className={styles.story}>
          <summary className={styles.cta}>Conheça nossa história <ArrowRight size={24} aria-hidden="true" /></summary>
          <p>O MTSUSHI ARTE nasceu da vontade de tratar cada peça como uma obra. Com arroz no ponto exato, cortes precisos e ingredientes selecionados, nossa cozinha combina a tradição japonesa com criações autorais.</p>
        </details>

        <dl className={styles.stats}>
          {[
            ["40", "+", "Criações autorais"],
            ["100", "%", "Preparado na hora"],
          ].map(([value, unit, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}<span>{unit}</span></dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
