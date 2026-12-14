import { business } from "@/content/business";

/** Dentist JSON-LD with verified facts only (hours wait for her confirmation). */
export function clinicJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: `${business.name} | ${business.tagline}`,
    telephone: business.whatsapp.value.tel,
    email: business.email.value,
    sameAs: [business.instagram.value.url, business.facebook.value.url],
    location: business.units.value.map((unit) => ({
      "@type": "Place",
      name: `${business.name}, ${unit.city}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: unit.street,
        addressLocality: unit.city,
        addressRegion: "RS",
        addressCountry: "BR",
      },
    })),
  };
}
