import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/content/photos";
import { rhinoPoints } from "@/content/treatments";

import styles from "./Rhino.module.css";

export function Rhino() {
  return (
    <section id="rinomodelacao" className={`section ${styles.section}`} aria-labelledby="rino-title">
      <span className={styles.vertical} aria-hidden="true">
        Rinomodelação
      </span>
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <p className="kicker">Em destaque</p>
          <h2 id="rino-title" className={styles.title}>
            Rinomodelação estruturada: <em>nariz delicado, sem cirurgia</em>
          </h2>
          <p className="lead">
            Com fios de PDO aplicados de forma estratégica, a rinomodelação trabalha o contorno do nariz e o perfil sem
            cortes. Veja o que ela pode fazer pelo seu nariz e pelo seu perfil.
          </p>
        </div>

        <div className={styles.photo}>
          <Photo photo={photos.espelho} sizes="(min-width: 900px) 46vw, 100vw" position="70% 40%" />
        </div>

        <ol className={styles.points}>
          {rhinoPoints.map((point, index) => (
            <li key={point.name}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{point.name}</h3>
              <p>{point.text}</p>
            </li>
          ))}
        </ol>

        <div className={styles.footer}>
          <p className="source-note">
            A indicação, o número de sessões e o que esperar são definidos na avaliação. Cada nariz é diferente, e os
            resultados variam de pessoa para pessoa.
          </p>
          <WhatsAppButton label="Agendar avaliação de rinomodelação" />
        </div>
      </div>
    </section>
  );
}
