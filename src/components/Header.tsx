"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";
import { NAV_LINKS } from "@/constants/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""} ${open ? "header--open" : ""}`}>
      <div className="container header__inner">
        <Logo />
        <nav className="nav" aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`nav__link ${isActive(l.href) ? "is-active" : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="header__cta">
          <WhatsAppButton label="WhatsApp" />
        </div>
        <button
          type="button"
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="container mobile-menu__nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`mobile-menu__link ${isActive(l.href) ? "is-active" : ""}`}>
              {l.label}
            </Link>
          ))}
          <WhatsAppButton size="lg" className="mobile-menu__cta" />
        </nav>
      </div>
    </header>
  );
}
