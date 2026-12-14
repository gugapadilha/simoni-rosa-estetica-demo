import type { Fact } from "./types";

const CHECKED_ON = "2026-12-14";
const WIX_SITE = "Site atual da Dra. Simoni Rosa no Wix (drasimonidarosa.wixsite.com/torresrs)";
const INSTAGRAM_POST = "Post de apresentação do Instagram @drasimonirosa, enviado pelo Guga em 14/12/2026";

export interface Unit {
  id: string;
  city: string;
  street: string;
  district: string;
  cityLine: string;
  mapsQuery: string;
}

export const business = {
  name: "Dra. Simoni Rosa",
  tagline: "Reabilitação Oral e Estética",
  /** Shown as written in her own post. The CFO usually wants "CRO-RS"; check the exact form with her. */
  cro: {
    value: "CRO 24.347",
    status: "confirmed",
    source: INSTAGRAM_POST,
    checkedOn: CHECKED_ON,
  } satisfies Fact<string>,
  /** Her own words on Instagram. Whether "especialista" may be used for this title is for her to confirm. */
  title: {
    value: "Especialista em Rinomodelação Estruturada",
    status: "toConfirm",
    source: INSTAGRAM_POST,
    checkedOn: CHECKED_ON,
  } satisfies Fact<string>,
  /** Same number on the Wix site and on the Instagram post. */
  whatsapp: {
    value: { display: "(51) 99905-8840", digits: "5551999058840", tel: "+5551999058840" },
    status: "confirmed",
    source: `${WIX_SITE} e ${INSTAGRAM_POST}`,
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  email: {
    value: "drasimonidarosa@gmail.com",
    status: "confirmed",
    source: WIX_SITE,
    checkedOn: CHECKED_ON,
  } satisfies Fact<string>,
  instagram: {
    value: { handle: "@drasimonirosa", url: "https://www.instagram.com/drasimonirosa/" },
    status: "confirmed",
    source: `Link no ${WIX_SITE}`,
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  facebook: {
    value: { url: "https://www.facebook.com/drasimonirosa" },
    status: "confirmed",
    source: `Link no ${WIX_SITE}`,
    checkedOn: CHECKED_ON,
  } satisfies Fact<unknown>,
  /** Torres is on both sources; Osório only on the Instagram post. */
  units: {
    value: [
      {
        id: "torres",
        city: "Torres",
        street: "Av. Castelo Branco, 1853",
        district: "Igra",
        cityLine: "Torres / RS",
        mapsQuery: "Av. Castelo Branco, 1853, Igra, Torres - RS",
      },
      {
        id: "osorio",
        city: "Osório",
        street: "Rua João Sarmento, 793",
        district: "Centro",
        cityLine: "Osório / RS",
        mapsQuery: "Rua João Sarmento, 793, Centro, Osório - RS",
      },
    ] satisfies Unit[],
    status: "confirmed",
    source: `${INSTAGRAM_POST}; Torres também no ${WIX_SITE}`,
    checkedOn: CHECKED_ON,
  } satisfies Fact<Unit[]>,
  /** One line on the Wix site, not split by city. */
  hours: {
    value: "Segunda a sexta, das 8h às 18h",
    status: "toConfirm",
    source: `${WIX_SITE} (não diz em qual cidade é cada dia)`,
    checkedOn: CHECKED_ON,
  } satisfies Fact<string>,
} as const;

const enc = encodeURIComponent;

export const mapsUrl = (unit: Unit): string => `https://www.google.com/maps/search/?api=1&query=${enc(unit.mapsQuery)}`;
export const wazeUrl = (unit: Unit): string => `https://waze.com/ul?q=${enc(unit.mapsQuery)}&navigate=yes`;
