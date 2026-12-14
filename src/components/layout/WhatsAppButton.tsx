import { links } from "@/lib/links";
import { ChatIcon } from "@/components/ui/icons";

interface WhatsAppButtonProps {
  label?: string;
  variant?: "primary" | "ghost" | "light";
  className?: string;
}

/** Opens WhatsApp with a short greeting already typed. */
export function WhatsAppButton({ label = "Agendar pelo WhatsApp", variant = "primary", className }: WhatsAppButtonProps) {
  const classes = ["btn", `btn--${variant}`, className].filter(Boolean).join(" ");
  return (
    <a className={classes} href={links.whatsapp} target="_blank" rel="noopener noreferrer">
      <ChatIcon />
      {label}
      <span className="visually-hidden"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}
