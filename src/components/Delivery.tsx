import { ArrowRight, CalendarDays, MapPin, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import styles from "./Delivery.module.css";

export default function Delivery() {
  return (
    <section className={styles.section} id="delivery" aria-labelledby="delivery-title">
      <div className={styles.art} aria-hidden="true">
        <img className={styles.scene} src="/images/delivery-sushi.webp" alt="" width={1374} height={1145} loading="lazy" decoding="async" />
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>Delivery</p>
        <h2 className={styles.title} id="delivery-title">A arte chega <em>até você.</em></h2>
        <p className={styles.lead}>Peças artesanais, embaladas com cuidado e entregues na sua casa.</p>

        <a className={styles.order} href={whatsappLink("Olá! Quero pedir no MTSUSHI ARTE.")} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden="true" />
          <span>Pedir no WhatsApp</span>
          <ArrowRight aria-hidden="true" />
        </a>

        <div className={styles.meta}>
          <a className={styles.location} href={whatsappLink("Olá! Gostaria de consultar a entrega para minha região em Jacarezinho.")} target="_blank" rel="noopener noreferrer">
            <MapPin aria-hidden="true" />
            <span>Entrega em {site.address.city}</span>
          </a>
          <p className={styles.hours}><CalendarDays aria-hidden="true" /><span>Segunda a sexta, das 18h às 23h</span></p>
        </div>
      </div>
    </section>
  );
}
