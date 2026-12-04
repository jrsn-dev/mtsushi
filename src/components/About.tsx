import styles from "./About.module.css";

export default function About() {
  return (
    <article id="arte" className={styles.profile} aria-labelledby="arte-title">
      <header className={styles.heading}>
        <p className={styles.location}>Jacarezinho, Paraná</p>
        <h1 id="arte-title">Nossa história</h1>
      </header>
      <img
        className={styles.portrait}
        src="/images/trajetoria-sushi.webp"
        alt="Mãos moldando um nigiri de salmão sobre a bancada."
        width={900}
        height={1125}
        fetchPriority="high"
        decoding="async"
      />
      <div className={styles.bio}>
        <p className={styles.intro}>O MTSUSHI ARTE nasceu da vontade de fazer de cada peça uma pequena obra.</p>
        <p>Começamos pelo que dá forma ao sushi: o ponto do arroz, a espessura do corte e o jeito de acomodar o peixe na mão. Ao longo de doze anos, fomos encontrando nossa maneira de cozinhar, entre os preparos tradicionais japoneses e as combinações que criamos na casa.</p>
        <p>Hoje, nossa cozinha chega às casas de Jacarezinho pelo delivery. O cuidado da bancada acompanha o pedido até a última etapa, quando acomodamos cada peça na caixa para a viagem.</p>
        <a className={styles.menu} href="/cardapio">Conheça o cardápio <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}
