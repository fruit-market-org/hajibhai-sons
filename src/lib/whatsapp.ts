import { COUNTRY_CODE, WHATSAPP_DEFAULT_MESSAGE, WHATSAPP_NUMBERS } from "@/constants/site";

export function whatsappLink(number: string = WHATSAPP_NUMBERS[0].number, message = WHATSAPP_DEFAULT_MESSAGE) {
  const digits = number.replace(/\D/g, "");
  const full = digits.length === 10 ? `${COUNTRY_CODE}${digits}` : digits;
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`;
}

export function formatPhone(number: string) {
  const d = number.replace(/\D/g, "");
  return d.length === 10 ? `+${COUNTRY_CODE} ${d.slice(0, 5)} ${d.slice(5)}` : number;
}
