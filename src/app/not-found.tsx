import Link from "next/link";
import FruitArt from "@/components/FruitArt";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container center">
        <FruitArt kind="banana" className="not-found__art" />
        <h1 className="page-hero__title">Page not found</h1>
        <p className="muted">Looks like this one slipped off the cart.</p>
        <Link href="/" className="btn btn--primary btn--md mt-md">
          Back to home
        </Link>
      </div>
    </section>
  );
}
