"use client";

import { useRef, useState } from "react";
import { PARTNERS } from "@/data/site";
import { Reveal } from "./Reveal";

export function PartnersSection() {
  const [activeIndex, setActiveIndex] = useState<0 | 1>(0);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const partner = PARTNERS[activeIndex];
  const otherIndex: 0 | 1 = activeIndex === 0 ? 1 : 0;
  const otherPartner = PARTNERS[otherIndex];

  const handleSelectPartner = (
    nextIndex: 0 | 1,
    scrollIntoViewIfNeeded = false
  ) => {
    setActiveIndex(nextIndex);

    if (
      scrollIntoViewIfNeeded &&
      typeof window !== "undefined" &&
      portraitRef.current
    ) {
      const rect = portraitRef.current.getBoundingClientRect();
      if (rect.top < 96 || window.innerWidth < 1024) {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        const targetY = Math.max(0, window.scrollY + rect.top - 96);
        window.scrollTo({
          top: targetY,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }
    }
  };

  const togglePartner = () => handleSelectPartner(otherIndex, false);

  return (
    <section
      className="w-full bg-bordo-velvet text-paper py-14 md:py-16 lg:py-20 border-y border-gold-imperial/25 overflow-x-clip"
      id="sobre"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Retrato solo estilo carrossel com setas sobre a imagem */}
          <div className="lg:col-span-5 relative scroll-mt-24" ref={portraitRef}>
            <Reveal delayMs={40}>
              <div className="relative aspect-[4/5] w-full max-w-[380px] mx-auto lg:mx-0 overflow-hidden border border-gold-imperial/35 bg-bordo-dark shadow-[0_24px_56px_-26px_rgba(0,0,0,0.72)]">
                {PARTNERS.map((item, idx) => {
                  const isActive = activeIndex === idx;
                  const exitTranslate =
                    idx === 0 ? "-translate-x-5" : "translate-x-5";
                  return (
                    <img
                      alt={item.imageAlt}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 w-full h-full object-cover object-top will-change-[opacity,transform] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "opacity-100 translate-x-0 scale-100 z-10"
                          : `opacity-0 ${exitTranslate} scale-[1.03] z-0 pointer-events-none`
                      }`}
                      key={item.id}
                      loading="lazy"
                      src={item.imageSrc}
                    />
                  );
                })}

                {/* Setas de carrossel diretamente sobre a imagem */}
                <button
                  aria-label={`Ver perfil anterior (${otherPartner.shortName})`}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bordo-dark/70 hover:bg-bordo text-gold-champagne hover:text-white border border-gold-imperial/40 backdrop-blur-xs flex items-center justify-center transition-all duration-200 cursor-pointer"
                  onClick={togglePartner}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M15 19l-7-7 7-7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  aria-label={`Ver próximo perfil (${otherPartner.shortName})`}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bordo-dark/70 hover:bg-bordo text-gold-champagne hover:text-white border border-gold-imperial/40 backdrop-blur-xs flex items-center justify-center transition-all duration-200 cursor-pointer"
                  onClick={togglePartner}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M9 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Faixa sutil na base do retrato */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-20 bg-gradient-to-t from-[#2c0b13]/92 via-[#2c0b13]/50 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 z-20 px-5 py-4 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-monogram text-[18px] text-white tracking-[0.03em] leading-tight">
                      {partner.name}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-champagne leading-snug">
                      {partner.oab}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/75">
                      {partner.cityLabel}
                    </p>
                  </div>
                  <span className="text-[12px] font-semibold tracking-[0.18em] text-gold-champagne/90 whitespace-nowrap shrink-0">
                    {partner.number} / 0{PARTNERS.length}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Título editorial + biografia individual + ficha acadêmica/atuação compacta */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-gold-champagne/90">
                Sobre as sócias
              </p>
              <h2 className="font-monogram font-medium uppercase tracking-[0.04em] leading-[1.1] text-[28px] sm:text-[36px] text-white">
                Conheça{" "}
                <span className="font-serif italic lowercase font-normal tracking-normal text-gold-champagne">
                  cada
                </span>{" "}
                Advogada
              </h2>
            </div>

            {/* Ambas as biografias ocupam a mesma célula de grid para manter altura idêntica sem salto */}
            <div className="grid">
              {PARTNERS.map((item, idx) => {
                const isActive = activeIndex === idx;
                const nextIdx: 0 | 1 = idx === 0 ? 1 : 0;
                const nextPartner = PARTNERS[nextIdx];
                return (
                  <div
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 space-y-5 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-100 translate-y-0 z-10"
                        : "opacity-0 translate-y-2 z-0 pointer-events-none select-none"
                    }`}
                    key={item.id}
                  >
                    <div>
                      <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-gold-champagne/85">
                        {item.role} · {item.oab}
                      </p>
                      <h3 className="mt-1 font-monogram font-medium uppercase tracking-[0.04em] leading-[1.12] text-[26px] sm:text-[32px] text-white">
                        {item.name}
                      </h3>
                    </div>

                    {/* Ficha de formação, instituição e volume de atuação */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 py-4 border-y border-gold-imperial/25">
                      <div className="sm:col-span-3 space-y-0.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-champagne/80">
                          Formação
                        </p>
                        <p className="font-serif text-[30px] text-gold-champagne leading-none pt-0.5">
                          {item.graduationYear}
                        </p>
                        <p className="text-[13px] text-white/75">
                          Ano de graduação
                        </p>
                      </div>

                      <div className="sm:col-span-4 sm:border-l sm:border-gold-imperial/20 sm:pl-4 space-y-0.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-champagne/80">
                          Atuação
                        </p>
                        <p className="font-serif text-[30px] text-gold-champagne leading-none pt-0.5">
                          {item.casesCount}
                        </p>
                        <p className="text-[13px] text-white/75 leading-snug">
                          {item.casesLabel}
                        </p>
                      </div>

                      <div className="sm:col-span-5 sm:border-l sm:border-gold-imperial/20 sm:pl-4 space-y-0.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-champagne/80">
                          Instituição
                        </p>
                        <p className="text-[15px] font-semibold text-white leading-snug pt-0.5">
                          {item.institution}
                        </p>
                        <p className="text-[13px] text-white/75 leading-snug">
                          {item.postGrad}
                        </p>
                      </div>
                    </div>

                    {/* Biografia individual */}
                    <div className="space-y-3 text-[17px] text-white/90 leading-relaxed">
                      {item.bio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <p className="text-[14px] text-white/75">
                      E-mail:{" "}
                      <a
                        className="text-gold-champagne hover:text-white underline decoration-gold-imperial/40 underline-offset-4 transition-colors"
                        href={`mailto:${item.email}`}
                        tabIndex={isActive ? 0 : -1}
                      >
                        {item.email}
                      </a>
                    </p>

                    {/* Atalho exclusivo do mobile para alternar no final da leitura (no tablet/PC usam as setas) */}
                    <div className="pt-1 flex md:hidden items-center justify-between gap-4">
                      <button
                        className="group inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-gold-champagne hover:text-white transition-colors duration-200 cursor-pointer py-1.5"
                        onClick={() => handleSelectPartner(nextIdx, true)}
                        tabIndex={isActive ? 0 : -1}
                        type="button"
                      >
                        {idx === 1 && (
                          <span
                            aria-hidden="true"
                            className="text-gold-imperial transition-transform duration-300 group-hover:-translate-x-1.5"
                          >
                            ←
                          </span>
                        )}
                        <span>Conhecer {nextPartner.shortName}</span>
                        {idx === 0 && (
                          <span
                            aria-hidden="true"
                            className="text-gold-imperial transition-transform duration-300 group-hover:translate-x-1.5"
                          >
                            →
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
