import { ArrowRight } from "lucide-react";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="arte" className={styles.section} aria-labelledby="arte-title">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h1 id="arte-title">Nossa arte</h1>
          <details className={styles.story}>
            <summary className={styles.cta}>Conheça nossa história <ArrowRight size={24} aria-hidden="true" /></summary>
            <p>O MTSUSHI ARTE nasceu da vontade de tratar cada peça como uma obra. Com arroz no ponto exato, cortes precisos e ingredientes selecionados, nossa cozinha combina a tradição japonesa com criações autorais.</p>
          </details>
        </div>

        <img
          className={styles.food}
          src="/images/tradicao-sushi.png"
          alt=""
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
  );
}
