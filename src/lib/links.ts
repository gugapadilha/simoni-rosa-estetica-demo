import { business } from "@/content/business";

const whatsappText = encodeURIComponent("Olá, Dra. Simoni! Vi o site e gostaria de agendar uma avaliação.");

/** All outbound links in one place so integrations can be swapped easily. */
export const links = {
  whatsapp: `https://wa.me/${business.whatsapp.value.digits}?text=${whatsappText}`,
  phone: `tel:${business.whatsapp.value.tel}`,
  email: `mailto:${business.email.value}`,
  instagram: business.instagram.value.url,
  facebook: business.facebook.value.url,
} as const;
