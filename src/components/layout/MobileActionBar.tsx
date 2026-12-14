import { ChatIcon, PinIcon, SparkleIcon } from "@/components/ui/icons";
import { links } from "@/lib/links";

import styles from "./MobileActionBar.module.css";

/** Fixed thumb-reach actions on phones; body gets matching bottom padding. */
export function MobileActionBar() {
  return (
    <nav aria-label="Ações rápidas" className={styles.bar}>
      <a href="#tratamentos" className={styles.item}>
        <SparkleIcon />
        Tratamentos
      </a>
      <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={`${styles.item} ${styles.primary}`}>
        <ChatIcon />
        Agendar
        <span className="visually-hidden"> pelo WhatsApp (abre em nova aba)</span>
      </a>
      <a href="#enderecos" className={styles.item}>
        <PinIcon />
        Endereços
      </a>
    </nav>
  );
}
