import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FruitArt from "@/components/FruitArt";
import CtaBanner from "@/components/CtaBanner";
import { COMPANY, GALLERY } from "@/constants/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `A glimpse of the fresh fruits at ${COMPANY.name}.`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A basket full of colour"
        subtitle="A glimpse of the fresh fruits we bring to our customers every day."
        art={["grapes", "strawberry"]}
      />
      <section className="section">
        <div className="container">
          <div className="gallery">
            {GALLERY.map((g, i) => (
              <figure key={g.title} className={`gallery__item gallery__item--${g.size ?? "regular"} tone-${i % 6}`}>
                {g.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={g.image} alt={g.title} className="gallery__img" loading="lazy" />
                ) : (
                  <FruitArt kind={g.art} title={g.title} className="gallery__art" />
                )}
                <figcaption className="gallery__caption">
                  <strong>{g.title}</strong>
                  <span>{g.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
