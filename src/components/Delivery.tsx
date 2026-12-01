import { ArrowRight, CalendarDays, MapPin, MessageCircle } from "lucide-react";
import styles from "./Delivery.module.css";
import { site, whatsappLink } from "@/lib/site";

export default function Delivery() {
  return (
    <section className={`section delivery ${styles.section}`} id="delivery" aria-labelledby="delivery-title">
      <svg className={styles.ribbon} viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 23 }, (_, i) => {
          const d = i - 11;
          return <path key={i} d={`M-40 ${74 + d * 8} C165 ${-20 + d * 7} 325 ${245 - d * 2} 570 ${177 + d * 2} S930 ${15 + d * 4} 1150 ${82 + d * 4} S1460 ${300 + d * 7} 1640 ${135 - d * 4}`} fill="none" stroke={i === 11 ? "#ff3047" : "#d41228"} strokeWidth={i === 11 ? 2 : .8} opacity={i === 11 ? 1 : .23 + (11 - Math.abs(d)) * .042} />;
        })}
      </svg>
      <div className="section__inner">
        <div className={`delivery__card ${styles.card}`} data-reveal>
          <div className={`delivery__copy ${styles.copy}`}>
            <h2 id="delivery-title">A arte chega <em>até você.</em></h2>
            <p>Peças artesanais, embaladas com cuidado e entregues na sua casa.</p>
            <div className={`delivery__actions ${styles.actions}`}>
              <a className="btn btn--red" href={whatsappLink("Olá! Quero pedir no MTSUSHI ARTE.")} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                <span>Pedir no WhatsApp</span>
                <ArrowRight className="btn__arrow" aria-hidden="true" />
              </a>
              <a className={styles.location} href={whatsappLink("Olá! Gostaria de consultar a entrega para minha região em Jacarezinho.")} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden="true" /><span>Delivery em {site.address.city}</span>
              </a>
            </div>
            <p className={`delivery__note ${styles.hours}`}><CalendarDays aria-hidden="true" /> <span>Segunda a sexta, das 18h às 23h</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
