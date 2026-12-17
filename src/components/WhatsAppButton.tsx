import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/lib/whatsapp";

type Props = {
  number?: string;
  label?: string;
  message?: string;
  variant?: "solid" | "outline" | "light";
  size?: "md" | "lg";
  className?: string;
};

export default function WhatsAppButton({
  number,
  label = "WhatsApp Us",
  message,
  variant = "solid",
  size = "md",
  className = "",
}: Props) {
  return (
    <a
      href={whatsappLink(number, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn--wa btn--${variant} btn--${size} ${className}`}
    >
      <WhatsAppIcon className="btn__icon" />
      <span>{label}</span>
    </a>
  );
}
