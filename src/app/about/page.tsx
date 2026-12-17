import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import FruitArt from "@/components/FruitArt";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { ABOUT, COMPANY, MILESTONES, PARTNERS, STATS } from "@/constants/site";
import { formatPhone, whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us",
  description: `The story of ${COMPANY.name} — fruit merchants since ${COMPANY.foundedYear}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={`${COMPANY.yearsOfExperience} years of freshness & trust`}
        subtitle={`Since ${COMPANY.foundedYear}, ${COMPANY.name} has been bringing the finest fruits to over ${COMPANY.customersServed} customers.`}
        art={["pomegranate", "muskmelon"]}
      />

      <section className="section">
        <div className="container split">
          <div className="split__content">
            <SectionHeading eyebrow="Our Story" title={ABOUT.heading} align="left" />
            {ABOUT.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : "muted"}>
                {p}
              </p>
            ))}
          </div>
          <div className="split__visual">
            <div className="art-collage">
              <FruitArt kind="pineapple" className="art-collage__a" />
              <FruitArt kind="watermelon" className="art-collage__b" />
              <FruitArt kind="muskmelon" className="art-collage__c" />
              <div className="art-collage__year">
                <span>Est.</span>
                <strong>{COMPANY.foundedYear}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-wrap stats-wrap--flat">
        <div className="container">
          <dl className="stats">
            {STATS.map((s) => (
              <div key={s.label} className="stats__item">
                <dt className="stats__label">{s.label}</dt>
                <dd className="stats__value">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            <div className="mv-card">
              <span className="eyebrow">Our Mission</span>
              <p>{ABOUT.mission}</p>
            </div>
            <div className="mv-card mv-card--alt">
              <span className="eyebrow">Our Vision</span>
              <p>{ABOUT.vision}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading eyebrow="Our Journey" title="Growing with every season" />
          <ol className="timeline">
            {MILESTONES.map((m) => (
              <li key={m.year} className="timeline__item">
                <span className="timeline__year">{m.year}</span>
                <h3 className="timeline__title">{m.title}</h3>
                <p className="timeline__desc">{m.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our Values" title="What we stand for" />
          <div className="grid grid--4">
            {ABOUT.values.map((v, i) => (
              <div key={v.title} className="value">
                <span className="value__num">0{i + 1}</span>
                <h3 className="value__title">{v.title}</h3>
                <p className="value__desc">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted" id="partners">
        <div className="container">
          <SectionHeading
            eyebrow="Our Partners"
            title="The family behind the business"
            subtitle="Reach any of our partners directly for orders and enquiries."
          />
          <div className="grid grid--3">
            {PARTNERS.map((p) => (
              <article key={p.name} className="partner">
                <div className="partner__avatar" aria-hidden="true">
                  {p.name.charAt(0)}
                </div>
                <h3 className="partner__name">{p.name}</h3>
                <p className="partner__role">{p.role}</p>
                {p.address && <p className="partner__address">{p.address}</p>}
                <p className="partner__phone">
                  <PhoneIcon className="icon" /> {formatPhone(p.phone)}
                </p>
                <a href={whatsappLink(p.phone)} target="_blank" rel="noopener noreferrer" className="btn btn--wa btn--outline btn--md">
                  <WhatsAppIcon className="btn__icon" />
                  <span>WhatsApp</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
