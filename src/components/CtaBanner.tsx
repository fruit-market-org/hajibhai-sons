import FruitArt from "./FruitArt";
import WhatsAppButton from "./WhatsAppButton";
import { CTA } from "@/constants/site";

export default function CtaBanner() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <FruitArt kind="watermelon" className="cta__art cta__art--a" />
          <FruitArt kind="orange" className="cta__art cta__art--b" />
          <div className="cta__content">
            <h2 className="cta__title">{CTA.title}</h2>
            <p className="cta__subtitle">{CTA.subtitle}</p>
          </div>
          <WhatsAppButton variant="light" size="lg" />
        </div>
      </div>
    </section>
  );
}
