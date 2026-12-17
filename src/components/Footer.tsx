import Link from "next/link";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, MailIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { COMPANY, NAV_LINKS, PRODUCT_HIGHLIGHT, SOCIAL, WHATSAPP_NUMBERS } from "@/constants/site";
import { formatPhone, whatsappLink } from "@/lib/whatsapp";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p className="footer__about">{COMPANY.tagline}. {PRODUCT_HIGHLIGHT}.</p>
          {(SOCIAL.instagram || SOCIAL.facebook) && (
            <div className="footer__social">
              {SOCIAL.instagram && (
                <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon className="icon" />
                </a>
              )}
              {SOCIAL.facebook && (
                <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon className="icon" />
                </a>
              )}
            </div>
          )}
        </div>

        <div>
          <h3 className="footer__title">Quick Links</h3>
          <ul className="footer__list">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">WhatsApp</h3>
          <ul className="footer__list">
            {WHATSAPP_NUMBERS.map((c) => (
              <li key={c.number}>
                <a href={whatsappLink(c.number)} target="_blank" rel="noopener noreferrer" className="footer__contact">
                  <WhatsAppIcon className="icon" />
                  <span>
                    {formatPhone(c.number)} <small>· {c.label}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Reach Us</h3>
          <ul className="footer__list">
            <li>
              <a href={`mailto:${COMPANY.email}`} className="footer__contact">
                <MailIcon className="icon" />
                <span className="break">{COMPANY.email}</span>
              </a>
            </li>
            {COMPANY.address && (
              <li className="footer__contact">
                <PinIcon className="icon" />
                <span>{COMPANY.address}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {year} {COMPANY.name}. All rights reserved.</span>
          <span>Serving fresh fruits since {COMPANY.foundedYear}</span>
        </div>
      </div>
    </footer>
  );
}
