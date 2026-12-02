import styles from "./About.module.css";

export default function About() {
  return (
    <section id="arte" className={styles.section} aria-labelledby="arte-title">
      <img
        className={styles.food}
        src="/images/tradicao-sushi.png"
        alt="Peças de sushi artesanal"
        width={1672}
        height={941}
        fetchPriority="high"
        decoding="async"
      />
      <div className={styles.copy}>
        <h1 id="arte-title">Nossa arte</h1>
        <h2>Conheça nossa história</h2>
        <p>O MTSUSHI ARTE nasceu da vontade de tratar cada peça como uma obra. Com arroz no ponto exato, cortes precisos e ingredientes selecionados, nossa cozinha combina a tradição japonesa com criações autorais.</p>
      </div>
    </section>
  );
}
