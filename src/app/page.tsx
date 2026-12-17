import Link from "next/link";
import FruitArt from "@/components/FruitArt";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowIcon, FeatureIcon } from "@/components/Icons";
import { ABOUT, COMPANY, HERO, PRODUCTS, STATS, WHY_CHOOSE_US } from "@/constants/site";

export default function HomePage() {
  const signature = PRODUCTS.filter((p) => p.category === "Signature");
  const more = PRODUCTS.filter((p) => p.category !== "Signature").slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="eyebrow">{HERO.eyebrow}</span>
            <h1 className="hero__title">{HERO.title}</h1>
            <p className="hero__subtitle">{HERO.subtitle}</p>
            <div className="hero__actions">
              <Link href="/products" className="btn btn--primary btn--lg">
                <span>{HERO.primaryCta}</span>
                <ArrowIcon className="btn__icon" />
              </Link>
              <WhatsAppButton label={HERO.secondaryCta} variant="outline" size="lg" />
            </div>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__circle" />
            <FruitArt kind="pineapple" className="hero__fruit hero__fruit--1" />
            <FruitArt kind="watermelon" className="hero__fruit hero__fruit--2" />
            <FruitArt kind="muskmelon" className="hero__fruit hero__fruit--3" />
            <FruitArt kind="mango" className="hero__fruit hero__fruit--4" />
            <FruitArt kind="dragonfruit" className="hero__fruit hero__fruit--5" />
            <div className="hero__badge">
              <strong>{COMPANY.yearsOfExperience}+</strong>
              <span>Years of trust</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-wrap">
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

      {/* Signature products */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our Speciality"
            title="Pineapple, Teti, Tarbuch & Exotic"
            subtitle="The fruits we are known for — plus every type of fruit, through every season."
          />
          <div className="grid grid--3">
            {[...signature, ...more].map((p) => (
              <ProductCard key={p.name} product={p} />
            ))}
          </div>
          <div className="center mt-xl">
            <Link href="/products" className="btn btn--ghost btn--md">
              <span>View all products</span>
              <ArrowIcon className="btn__icon" />
            </Link>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="section section--tinted">
        <div className="container split">
          <div className="split__visual">
            <div className="art-collage">
              <FruitArt kind="pomegranate" className="art-collage__a" />
              <FruitArt kind="grapes" className="art-collage__b" />
              <FruitArt kind="orange" className="art-collage__c" />
              <div className="art-collage__year">
                <span>Est.</span>
                <strong>{COMPANY.foundedYear}</strong>
              </div>
            </div>
          </div>
          <div className="split__content">
            <SectionHeading eyebrow="About Us" title={ABOUT.heading} align="left" />
            <p className="lead">{ABOUT.paragraphs[0]}</p>
            <p className="muted">{ABOUT.paragraphs[1]}</p>
            <Link href="/about" className="btn btn--primary btn--md mt-md">
              <span>Our story</span>
              <ArrowIcon className="btn__icon" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Freshness you can count on"
            subtitle={`For over ${COMPANY.yearsOfExperience} years, customers have trusted us for quality, fairness and reliable supply.`}
          />
          <div className="grid grid--4">
            {WHY_CHOOSE_US.map((f) => (
              <div key={f.title} className="feature">
                <div className="feature__icon">
                  <FeatureIcon name={f.icon} className="icon-lg" />
                </div>
                <h3 className="feature__title">{f.title}</h3>
                <p className="feature__desc">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
