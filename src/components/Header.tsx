"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { FacebookIcon, InstagramIcon } from "./Icons";

const NAV_ITEMS = [
  { label: "Simulador", href: "/#simulador" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Áreas", href: "/#servicos" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Dúvidas", href: "/#duvidas" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold =
        window.innerWidth >= 1024 ? Math.round(window.innerHeight * 1.82) : 40;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 w-full border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-canvas/95 backdrop-blur-md border-rule/75 shadow-[0_6px_24px_-18px_rgba(74,21,33,0.22)]"
          : "bg-transparent border-transparent shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-6">
        <a
          aria-label="Voltar ao início — Ferreguete & Gregório"
          className={`hidden md:inline-block font-monogram text-[15px] tracking-[0.16em] uppercase text-bordo transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          href="/#inicio"
        >
          Ferreguete <span className="font-serif italic text-gold lowercase tracking-normal">&amp;</span> Gregório
        </a>

        <nav
          aria-label="Navegação principal"
          className="flex flex-wrap items-center justify-center md:justify-center gap-x-6 lg:gap-x-8 gap-y-1.5 mx-auto md:mx-0"
        >
          {NAV_ITEMS.map((item) => (
            <a
              className="text-[14px] sm:text-[15px] font-medium uppercase tracking-[0.12em] text-ink/90 hover:text-bordo transition-colors duration-200 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-gold hover:after:w-full after:transition-all after:duration-300"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            aria-label={`Instagram ${SITE.instagramHandle}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-bordo/20 text-bordo hover:bg-bordo hover:text-gold-champagne transition-colors duration-200"
            href={SITE.instagramUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            aria-label={`Facebook ${SITE.facebookHandle}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-bordo/20 text-bordo hover:bg-bordo hover:text-gold-champagne transition-colors duration-200"
            href={SITE.facebookUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <FacebookIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
