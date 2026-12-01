import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
  { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, Icon: MessageCircle },
].filter((social) => social.href);

export default function Footer() {
  return (
    <footer id="contato" className="footer footer--minimal">
      <div className="section__inner">
        <div className="footer__main">
          <a className="brand footer__official-brand" href="#inicio" aria-label="MTSUSHI ARTE — início">
            <img src="/images/mt-sushi-logo-static.svg" alt="MT Sushi Arte" width={1575} height={401} loading="lazy" decoding="async" />
          </a>
          <nav className="footer__links" aria-label="Navegação do rodapé">
            <a href="/cardapio">Cardápio</a>
            <a href="#delivery">Delivery</a>
          </nav>
          <div className="socials" aria-label="Redes sociais">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="footer__bottom">
          <span>© <span id="year">{new Date().getFullYear()}</span> MTSUSHI ARTE. Todos os direitos reservados.</span>
          <a className="footer__credit" href="https://fluidy.site" target="_blank" rel="noopener noreferrer"><span>Desenvolvido por</span><img src="/images/fluidy-navbar.svg" alt="Fluidy" width={82} height={22} decoding="async" loading="lazy" /></a>
        </div>
      </div>
    </footer>
  );
}
