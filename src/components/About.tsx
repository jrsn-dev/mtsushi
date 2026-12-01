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
        <div className={styles.visual} aria-hidden="true">
          <svg className={styles.enso} viewBox="0 0 400 400" fill="none">
            <circle cx="200" cy="200" r="161" stroke="#850e17" strokeWidth="30" strokeDasharray="850 162" transform="rotate(32 200 200)" opacity=".5" />
            <circle cx="200" cy="200" r="177" stroke="#a61922" strokeWidth="2" strokeDasharray="430 680" transform="rotate(160 200 200)" opacity=".6" />
          </svg>
          <img className={styles.food} src="/images/editorial-chopsticks.webp" alt="" width={554} height={312} loading="lazy" decoding="async" />
        </div>
        <a className={styles.cta} href="/cardapio">Conheça nossas criações <ArrowRight size={22} aria-hidden="true" /></a>
        <dl className={styles.stats}>
          {[["40", "+", "Criações autorais"], ["100", "%", "Preparado na hora"]].map(([value, unit, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}<sup>{unit}</sup></dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
