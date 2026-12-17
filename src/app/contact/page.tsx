import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ClockIcon, MailIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { COMPANY, CONTACT, WHATSAPP_NUMBERS } from "@/constants/site";
import { formatPhone } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: `WhatsApp ${COMPANY.name} for orders, prices and bulk enquiries.`,
};

export default function ContactPage() {
  const [primary, ...others] = WHATSAPP_NUMBERS;
  return (
    <>
      <PageHero eyebrow="Contact Us" title={CONTACT.heading} subtitle={CONTACT.subtitle} art={["orange", "kiwi"]} />

      <section className="section">
        <div className="container contact">
          <div className="contact__main">
            <div className="contact__wa-icon">
              <WhatsAppIcon className="icon-xl" />
            </div>
            <h2 className="contact__title">Chat with us on WhatsApp</h2>
            <p className="muted">Tap the button below to start a conversation instantly.</p>
            <p className="contact__number">{formatPhone(primary.number)}</p>
            <WhatsAppButton number={primary.number} size="lg" label="WhatsApp Us" />

            {others.length > 0 && (
              <div className="contact__others">
                <p className="contact__others-label">Or reach our other partners</p>
                <div className="contact__others-list">
                  {others.map((c) => (
                    <WhatsAppButton
                      key={c.number}
                      number={c.number}
                      variant="outline"
                      label={`${c.label} · ${formatPhone(c.number)}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="contact__info">
            <div className="info-card">
              <MailIcon className="icon-lg info-card__icon" />
              <div>
                <h3>Email</h3>
                <p className="break">{COMPANY.email}</p>
              </div>
            </div>
            <div className="info-card">
              <ClockIcon className="icon-lg info-card__icon" />
              <div>
                <h3>Business Hours</h3>
                <p>{COMPANY.businessHours}</p>
              </div>
            </div>
            {COMPANY.address && (
              <div className="info-card">
                <PinIcon className="icon-lg info-card__icon" />
                <div>
                  <h3>Address</h3>
                  <p>{COMPANY.address}</p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
