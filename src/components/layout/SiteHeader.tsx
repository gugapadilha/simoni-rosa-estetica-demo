import { MobileMenu } from "./MobileMenu";
import { navItems } from "./nav-items";
import styles from "./SiteHeader.module.css";
import { ThemeToggle } from "./ThemeToggle";
import { WhatsAppButton } from "./WhatsAppButton";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.brand} aria-label="Dra. Simoni Rosa, ir para o início">
          <Wordmark />
        </a>
        <nav aria-label="Seções" className={styles.nav}>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
        <WhatsAppButton label="Agendar avaliação" className={styles.cta} />
        <MobileMenu />
      </div>
    </header>
  );
}
