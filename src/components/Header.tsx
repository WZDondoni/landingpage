"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-canvas/90 backdrop-blur-md border-b border-rule/75"
          : "bg-gradient-to-b from-[#d8cfc6]/85 via-[#dfd7cf]/45 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-center sm:justify-start">
        <nav
          aria-label="Navegação principal"
          className="flex flex-wrap items-center justify-center sm:justify-start gap-x-7 gap-y-1.5"
        >
          <a
            className="text-[16px] font-medium text-ink hover:text-bordo transition-colors duration-150 py-1"
            href="/#simulador"
          >
            Simulador
          </a>
          <a
            className="text-[16px] font-medium text-ink hover:text-bordo transition-colors duration-150 py-1"
            href="/#como-funciona"
          >
            Como funciona
          </a>
          <a
            className="text-[16px] font-medium text-ink hover:text-bordo transition-colors duration-150 py-1"
            href="/#servicos"
          >
            Serviços
          </a>
          <a
            className="text-[16px] font-medium text-ink hover:text-bordo transition-colors duration-150 py-1"
            href="/#duvidas"
          >
            Dúvidas
          </a>
        </nav>
      </div>
    </header>
  );
}
