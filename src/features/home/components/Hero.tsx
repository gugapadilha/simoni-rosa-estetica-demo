import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PetalMark } from "@/components/ui/PetalMark";
import { Photo } from "@/components/ui/Photo";
import { business } from "@/content/business";
import { photos } from "@/content/photos";

import styles from "./Hero.module.css";

const highlights = ["Rinomodelação estruturada", "Harmonização facial", "Bioestimuladores", "Lentes e facetas"];

export function Hero() {
  return (
    <section id="inicio" className={`${styles.hero} mist`} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="kicker">Torres e Osório · RS</p>
          <h1 id="hero-title" className={styles.title}>
            Transformar muito mais que <em>sorrisos</em>
          </h1>
          <p className={styles.lead}>
            Harmonização facial e do sorriso, rinomodelação estruturada e odontologia com a {business.name}. Tudo
            começa com uma avaliação feita para o seu rosto.
          </p>
          <div className={styles.actions}>
            <WhatsAppButton label="Agendar avaliação" />
            <ButtonLink href="#tratamentos" variant="ghost">
              Conhecer os tratamentos
            </ButtonLink>
          </div>
          <ul className={styles.highlights} aria-label="Destaques">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.media}>
          <PetalMark className={styles.bgMark} />
          <div className={styles.arch}>
            <Photo photo={photos.rostoMaos} sizes="(min-width: 900px) 34vw, 78vw" priority position="50% 30%" />
          </div>
          <div className={styles.round}>
            <Photo photo={photos.brincos} sizes="(min-width: 900px) 14vw, 34vw" position="50% 35%" />
          </div>
          <p className={styles.badge}>
            <span>{business.cro.value}</span>
            Reabilitação oral e estética
          </p>
        </div>
      </div>
    </section>
  );
}
