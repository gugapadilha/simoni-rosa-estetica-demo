import { business } from "@/content/business";
import { links } from "@/lib/links";

import styles from "./SiteFooter.module.css";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  return (
    <footer className={`${styles.footer} on-plum`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Wordmark size="lg" tone="light" />
          <p>Responsável técnica: {business.name}, {business.cro.value}</p>
          <ul className={styles.units}>
            {business.units.value.map((unit) => (
              <li key={unit.id}>
                {unit.street}, {unit.district}, {unit.cityLine}
              </li>
            ))}
          </ul>
        </div>
        <ul className={styles.links}>
          <li>
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp {business.whatsapp.value.display}
              <span className="visually-hidden"> (abre em nova aba)</span>
            </a>
          </li>
          <li>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer">
              Instagram {business.instagram.value.handle}
              <span className="visually-hidden"> (abre em nova aba)</span>
            </a>
          </li>
          <li>
            <a href={links.facebook} target="_blank" rel="noopener noreferrer">
              Facebook<span className="visually-hidden"> (abre em nova aba)</span>
            </a>
          </li>
          <li>
            <a href={links.email}>{business.email.value}</a>
          </li>
        </ul>
        <p className={styles.demo}>
          Esta é uma prévia não oficial, criada para apresentação e fora dos buscadores. As imagens vêm dos posts do
          Instagram da Dra. Simoni e são usadas só nesta prévia. As informações deste site não substituem a avaliação
          profissional.
        </p>
      </div>
    </footer>
  );
}
