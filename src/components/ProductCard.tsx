import FruitArt from "./FruitArt";
import type { Product } from "@/constants/site";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className={`product-card product-card--${product.category.toLowerCase()}`}>
      <div className="product-card__media">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt={product.name} className="product-card__img" loading="lazy" />
        ) : (
          <FruitArt kind={product.art} title={product.name} className="product-card__art" />
        )}
        <span className="product-card__tag">{product.category}</span>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">
          {product.name}
          {product.localName && <span className="product-card__local">{product.localName}</span>}
        </h3>
        <p className="product-card__desc">{product.description}</p>
      </div>
    </article>
  );
}
