/**
 * Tratamentos que a Dra. Simoni já divulga no site do Wix e no Instagram.
 * Textos reescritos de forma neutra: sem promessas, prazos, preços ou
 * resultados. Cada indicação depende de avaliação.
 */
export interface Treatment {
  name: string;
  text: string;
}

export interface TreatmentGroup {
  id: string;
  title: string;
  intro: string;
  items: Treatment[];
}

export const treatmentGroups: TreatmentGroup[] = [
  {
    id: "rosto",
    title: "Harmonização facial",
    intro: "Procedimentos para equilibrar traços e cuidar da pele, planejados para cada rosto.",
    items: [
      {
        name: "Preenchimento com ácido hialurônico",
        text: "Repõe volume e suaviza sulcos. Também pode ser usado em lábios, queixo, mandíbula e maçãs do rosto.",
      },
      {
        name: "Toxina botulínica",
        text: "Relaxa músculos de expressão para suavizar linhas, como as da testa e ao redor dos olhos.",
      },
      {
        name: "Bioestimuladores de colágeno",
        text: "Estimulam a produção de colágeno da própria pele, no rosto e no corpo, como nos glúteos. A marca é escolhida caso a caso.",
      },
      {
        name: "Fios de PDO",
        text: "Fios absorvíveis colocados sob a pele para sustentação e estímulo de colágeno, sem cirurgia.",
      },
      {
        name: "Skinbooster",
        text: "Hidratação injetável com ácido hialurônico, indicada para linhas finas e viço da pele.",
      },
    ],
  },
  {
    id: "sorriso",
    title: "Sorriso e reabilitação oral",
    intro: "Saúde da boca e estética do sorriso juntas, a base da reabilitação oral.",
    items: [
      {
        name: "Facetas e lentes de contato dental",
        text: "Para mudar cor, forma ou alinhamento aparente dos dentes, conforme o planejamento.",
      },
      {
        name: "Clareamento dental",
        text: "Clareia a cor dos dentes com acompanhamento profissional.",
      },
      {
        name: "Invisalign",
        text: "Alinhadores transparentes para correção ortodôntica.",
      },
      {
        name: "Próteses e reabilitação oral",
        text: "Para devolver função e estética quando há dentes perdidos ou desgastados.",
      },
      {
        name: "Odontologia clínica",
        text: "Limpeza, restaurações e o cuidado de rotina com a saúde bucal.",
      },
    ],
  },
];

/** From her rhinomodeling carousel on Instagram, reworded. */
export const rhinoPoints: Treatment[] = [
  {
    name: "Dorso nasal",
    text: "Irregularidades no dorso podem ser disfarçadas com a aplicação estratégica de fios de PDO, para um visual mais uniforme.",
  },
  {
    name: "Nariz adunco",
    text: "Quando há uma curvatura marcada no meio do nariz, a avaliação mostra o que pode ser suavizado sem cirurgia.",
  },
  {
    name: "Ponte nasal",
    text: "Os fios de PDO ajudam a definir e realçar a ponte do nariz, de forma sutil.",
  },
];
