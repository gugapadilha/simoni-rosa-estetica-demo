import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ConfirmTag } from "@/components/ui/ConfirmTag";
import { ClockIcon, PinIcon } from "@/components/ui/icons";
import { business, mapsUrl, wazeUrl } from "@/content/business";

import styles from "./Locations.module.css";

const steps = [
  { title: "Chame no WhatsApp", text: "Conte o que você quer cuidar e escolha a cidade mais perto de você." },
  { title: "Avaliação no consultório", text: "A Dra. Simoni avalia o seu caso e responde às suas dúvidas." },
  { title: "Um plano só seu", text: "Você sai sabendo o que é indicado, em que ordem e por quê." },
];

export function Locations() {
  return (
    <section id="enderecos" className={`section ${styles.section}`} aria-labelledby="enderecos-title">
      <div className="container">
        <div className={styles.head}>
          <p className="kicker">Onde atende</p>
          <h2 id="enderecos-title" className={styles.title}>
            Em <em>Torres</em> e em <em>Osório</em>
          </h2>
          <p className={styles.hours}>
            <ClockIcon />
            {business.hours.value}
            <ConfirmTag what="Dias e horários de atendimento em cada cidade" label="dias por cidade a confirmar" />
          </p>
        </div>

        <ul className={styles.units}>
          {business.units.value.map((unit) => (
            <li key={unit.id} className={styles.unit}>
              <span className={styles.pin} aria-hidden="true">
                <PinIcon />
              </span>
              <h3>{unit.city}</h3>
              <address>
                {unit.street}
                <br />
                {unit.district}, {unit.cityLine}
              </address>
              <div className={styles.actions}>
                <ButtonLink href={mapsUrl(unit)} variant="ghost">
                  Google Maps
                </ButtonLink>
                <ButtonLink href={wazeUrl(unit)} variant="ghost">
                  Waze
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.steps}>
          <h3 className={styles.stepsTitle}>Como agendar</h3>
          <ol>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.number} aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <WhatsAppButton label={`WhatsApp ${business.whatsapp.value.display}`} />
        </div>
      </div>
    </section>
  );
}
