import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ConfirmTag } from "@/components/ui/ConfirmTag";
import { Photo } from "@/components/ui/Photo";
import { business } from "@/content/business";
import { photos } from "@/content/photos";

import styles from "./About.module.css";

export function About() {
  return (
    <section id="sobre" className="section" aria-labelledby="sobre-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.photoWrap}>
          <div className={styles.photo}>
            <Photo photo={photos.doutora} sizes="(min-width: 900px) 34vw, 86vw" position="50% 25%" />
          </div>
          <span className={styles.signature} aria-hidden="true">
            Simoni Rosa
          </span>
        </div>

        <div className={styles.copy}>
          <p className="kicker">A doutora</p>
          <h2 id="sobre-title" className={styles.title}>
            Prazer, eu sou a <em>Dra. Simoni Rosa</em>
          </h2>
          <p className={styles.role}>
            {business.title.value}{" "}
            <ConfirmTag what="Uso do termo especialista neste título" label="título a confirmar" />
          </p>
          <div className="gold-rule" aria-hidden="true" />
          <p>
            Nascida em Torres, a Dra. Simoni é formada em Odontologia e em Enfermagem pela ULBRA, com pós-graduação
            em Harmonização Orofacial. O primeiro contato com a harmonização facial veio em 2016.
          </p>
          <p>
            Hoje ela une a reabilitação oral à estética do rosto, com atendimento em Torres e em Osório, sempre a
            partir de uma avaliação individual.
          </p>

          <dl className={styles.facts}>
            <div>
              <dt>Formação</dt>
              <dd>Odontologia e Enfermagem, ULBRA</dd>
            </div>
            <div>
              <dt>Pós-graduação</dt>
              <dd>Harmonização Orofacial</dd>
            </div>
            <div>
              <dt>Registro</dt>
              <dd>{business.cro.value}</dd>
            </div>
            <div>
              <dt>Atende em</dt>
              <dd>Torres e Osório</dd>
            </div>
          </dl>

          <WhatsAppButton label="Conversar com a Dra. Simoni" variant="ghost" />
        </div>
      </div>
    </section>
  );
}
