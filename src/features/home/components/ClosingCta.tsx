import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CameraIcon } from "@/components/ui/icons";
import { PetalMark } from "@/components/ui/PetalMark";
import { Photo } from "@/components/ui/Photo";
import { business } from "@/content/business";
import { photos } from "@/content/photos";
import { links } from "@/lib/links";

import styles from "./ClosingCta.module.css";

export function ClosingCta() {
  return (
    <section className={`${styles.band} on-plum`} aria-labelledby="agendar-title">
      <PetalMark className={styles.mark} />
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="kicker">Agende sua avaliação</p>
          <h2 id="agendar-title" className={styles.title}>
            Vamos conversar sobre o que <em>você quer realçar?</em>
          </h2>
          <p className="lead">
            Mande uma mensagem pelo WhatsApp e combine o melhor dia em Torres ou em Osório.
          </p>
          <div className={styles.actions}>
            <WhatsAppButton label="Chamar no WhatsApp" variant="light" />
            <ButtonLink href={links.instagram} variant="ghost">
              <CameraIcon />
              {business.instagram.value.handle}
            </ButtonLink>
          </div>
        </div>
        <div className={styles.photo}>
          <Photo photo={photos.perfil} sizes="(min-width: 900px) 30vw, 70vw" position="30% 40%" />
        </div>
      </div>
    </section>
  );
}
