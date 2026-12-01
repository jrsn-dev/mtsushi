import { ArrowRight, Bike, CalendarDays, ChefHat, MapPin, MessageCircle, Package } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import styles from "./Delivery.module.css";

export default function Delivery() {
  return (
    <section className={styles.section} id="delivery" aria-labelledby="delivery-title">
      <div className={styles.art} aria-hidden="true">
        <div className={styles.artwork}>
          <img className={styles.scene} src="/images/delivery-editorial.webp" alt="" width={1897} height={829} loading="lazy" decoding="async" />
          <img className={styles.bagLogo} src="/images/mt-sushi-logo-stacked-static.svg" alt="" width={1084} height={600} loading="lazy" decoding="async" />
        </div>
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>Delivery MTSUSHI ARTE</p>
        <h2 className={styles.title} id="delivery-title">A arte chega <em>até você.</em></h2>
        <p className={styles.lead}>Peças artesanais, embaladas com cuidado e entregues na sua casa.</p>

        <ul className={styles.benefits} aria-label="Benefícios da entrega">
          <li><Bike aria-hidden="true" /><span>Entrega<br />rápida</span></li>
          <li><ChefHat aria-hidden="true" /><span>Qualidade<br />artesanal</span></li>
          <li><Package aria-hidden="true" /><span>Embalagem<br />segura</span></li>
        </ul>

        <div className={styles.actions}>
          <a className={styles.order} href={whatsappLink("Olá! Quero pedir no MTSUSHI ARTE.")} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            <span>Pedir no WhatsApp</span>
            <ArrowRight aria-hidden="true" />
          </a>
          <a className={styles.location} href={whatsappLink("Olá! Gostaria de consultar a entrega para minha região em Jacarezinho.")} target="_blank" rel="noopener noreferrer">
            <MapPin aria-hidden="true" />
            <span>Delivery em {site.address.city}</span>
          </a>
        </div>

        <p className={styles.hours}><CalendarDays aria-hidden="true" /><span>Segunda a sexta, das 18h às 23h</span></p>
      </div>
    </section>
  );
}
