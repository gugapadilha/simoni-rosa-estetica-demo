import { Photo } from "@/components/ui/Photo";
import { photos, type Photo as PhotoData } from "@/content/photos";
import { treatmentGroups } from "@/content/treatments";

import styles from "./Treatments.module.css";

const groupPhotos: Record<string, PhotoData> = {
  rosto: photos.sorrisoMaduro,
  sorriso: photos.labios,
};

export function Treatments() {
  return (
    <section id="tratamentos" className="section" aria-labelledby="tratamentos-title">
      <div className="container">
        <div className={styles.head}>
          <p className="kicker">Tratamentos</p>
          <h2 id="tratamentos-title" className={styles.title}>
            Do sorriso ao <em>contorno do rosto</em>
          </h2>
          <p className="lead">
            Cada plano começa por uma avaliação, em que a Dra. Simoni explica o que faz sentido para o seu caso.
          </p>
        </div>

        <div className={styles.groups}>
          {treatmentGroups.map((group) => {
            const photo = groupPhotos[group.id];
            return (
              <article key={group.id} className={styles.group} aria-labelledby={`grupo-${group.id}`}>
                {photo ? (
                  <div className={styles.photo}>
                    <Photo photo={photo} sizes="(min-width: 900px) 40vw, 100vw" position="50% 30%" />
                  </div>
                ) : null}
                <div className={styles.body}>
                  <h3 id={`grupo-${group.id}`} className={styles.groupTitle}>
                    {group.title}
                  </h3>
                  <p className={styles.intro}>{group.intro}</p>
                  <ul className={styles.items}>
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <h4>{item.name}</h4>
                        <p>{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
