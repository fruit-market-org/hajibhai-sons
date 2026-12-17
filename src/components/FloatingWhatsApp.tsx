import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon className="wa-float__icon" />
    </a>
  );
}
