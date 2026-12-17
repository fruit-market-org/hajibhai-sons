import Link from "next/link";
import LogoMark from "./LogoMark";
import { COMPANY } from "@/constants/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label={`${COMPANY.name} — Home`}>
      <LogoMark className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">{COMPANY.name}</span>
        <span className="logo__sub">Since {COMPANY.foundedYear}</span>
      </span>
    </Link>
  );
}
