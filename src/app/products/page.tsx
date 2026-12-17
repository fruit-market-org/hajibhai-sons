import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import CtaBanner from "@/components/CtaBanner";
import { COMPANY, PRODUCT_CATEGORIES, PRODUCT_HIGHLIGHT, PRODUCTS } from "@/constants/site";

export const metadata: Metadata = {
  title: "Products",
  description: `${PRODUCT_HIGHLIGHT}. Explore the complete fruit range of ${COMPANY.name}.`,
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="All types of fruits, under one roof"
        subtitle={PRODUCT_HIGHLIGHT}
        art={["watermelon", "dragonfruit"]}
      />

      <nav className="container chips" aria-label="Product categories">
        {PRODUCT_CATEGORIES.map((c) => (
          <a key={c.name} href={`#${c.name.toLowerCase()}`} className="chip">
            {c.name}
          </a>
        ))}
      </nav>

      {PRODUCT_CATEGORIES.map((c, i) => {
        const items = PRODUCTS.filter((p) => p.category === c.name);
        if (!items.length) return null;
        return (
          <section key={c.name} id={c.name.toLowerCase()} className={`section anchor ${i % 2 ? "section--tinted" : ""}`}>
            <div className="container">
              <SectionHeading eyebrow={`${c.name} Fruits`} title={c.name} subtitle={c.description} />
              <div className="grid grid--4">
                {items.map((p) => (
                  <ProductCard key={p.name} product={p} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section">
        <div className="container note">
          <p>
            Don&apos;t see what you&apos;re looking for? We deal in <strong>all types of fruits</strong> — message us
            on WhatsApp for today&apos;s availability and prices.
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
