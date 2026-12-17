import type { FruitKind } from "./FruitArt";
import FruitArt from "./FruitArt";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  art?: [FruitKind, FruitKind];
};

export default function PageHero({ eyebrow, title, subtitle, art = ["mango", "pineapple"] }: Props) {
  return (
    <section className="page-hero">
      <FruitArt kind={art[0]} className="page-hero__art page-hero__art--left" />
      <FruitArt kind={art[1]} className="page-hero__art page-hero__art--right" />
      <div className="container page-hero__inner">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
