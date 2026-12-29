"use client";

import { useState } from "react";
import { SITE, UNITS } from "@/data/site";
import { FgMonogram, InstagramIcon } from "./Icons";

export function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <section className="relative w-full overflow-x-clip" id="inicio">
      {/* PALCO DE ESTÚDIO FULL-BLEED E CLEAN (ref. Inmigración Simple + poltronas caramelo) */}
      <div
        className="relative w-full"
        style={{
          background:
            "linear-gradient(110deg, #d7cec5 0%, #e4ddd5 44%, #ede7e0 100%)",
        }}
      >
        {/* Foto full-bleed no desktop, posicionada à direita com amplo respiro à esquerda */}
        {!photoMissing && (
          <div className="hidden lg:block absolute inset-0 max-w-[1680px] mx-auto overflow-hidden">
            <img
              alt="Dra. Brena Ferreguete e Dra. Eliane Gregório sentadas em poltronas de couro caramelo em estúdio claro, olhando diretamente para a câmera"
              className="w-full h-full object-cover object-[84%_52%]"
              onError={() => setPhotoMissing(true)}
              src="/assets/advogadas.jpg"
            />
            {/* Fusão imperceptível nas extremidades para telas ultrawide */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24"
              style={{
                background:
                  "linear-gradient(to right, #d7cec5 0%, rgba(215, 206, 197, 0) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-20"
              style={{
                background:
                  "linear-gradient(to left, #ede7e0 0%, rgba(237, 231, 224, 0) 100%)",
              }}
            />
          </div>
        )}

        {/* Bloco editorial ocupando a metade esquerda diretamente sobre o estúdio */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-10 sm:pt-32 lg:pt-36 lg:pb-24 lg:min-h-[660px] flex flex-col justify-center">
          {/* Marca d'água arquitetônica sutil do monograma FG na parede do estúdio */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden lg:block absolute left-2 xl:left-4 top-1/2 -translate-y-1/2 text-bordo/[0.045]"
          >
            <FgMonogram className="w-[260px] h-[322px] xl:w-[290px] xl:h-[360px]" variant="watermark" />
          </div>

          <div className="relative w-full max-w-[430px] sm:max-w-[500px] lg:max-w-[495px] xl:max-w-[535px] mx-auto lg:mx-0">
            <p className="mb-3 sm:mb-4 text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.28em] text-bordo/65">
              Desde {SITE.foundedYear}
            </p>

            {/* Assinatura tipográfica monumental ocupando a metade esquerda */}
            <h1 className="m-0">
              <span className="sr-only">{SITE.fullName}</span>
              <span aria-hidden="true" className="block">
                <span className="block whitespace-nowrap font-monogram font-medium text-bordo uppercase tracking-[0.045em] leading-[0.95] text-[clamp(1.85rem,4.1vw,3.65rem)]">
                  <span className="text-[1.15em] font-semibold">F</span>erreguete
                </span>
                <span className="mt-1 sm:mt-1.5 pl-4 sm:pl-9 lg:pl-11 flex items-baseline whitespace-nowrap gap-2.5 sm:gap-4">
                  <span className="font-serif italic font-normal text-[clamp(2.35rem,4.9vw,4.5rem)] leading-[0.8] bg-gradient-to-br from-[#b88f2d] via-[#8f6914] to-[#c7a042] bg-clip-text text-transparent pr-1.5">
                    &amp;
                  </span>
                  <span className="font-monogram font-medium text-bordo uppercase tracking-[0.045em] leading-[0.95] text-[clamp(1.85rem,4.1vw,3.65rem)]">
                    <span className="text-[1.15em] font-semibold">G</span>regório
                  </span>
                </span>
              </span>
            </h1>

            {/* Filetes dourados oficiais ladeando ADVOCACIA */}
            <div className="mt-5 sm:mt-6 flex items-center gap-3.5 sm:gap-4">
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[#9b7419]/15 via-[#9b7419]/75 to-[#9b7419]/75"
              />
              <span className="font-sans font-medium text-[13px] sm:text-[14.5px] uppercase tracking-[0.46em] pl-[0.46em] text-bordo/90 whitespace-nowrap">
                Advocacia
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-l from-[#9b7419]/15 via-[#9b7419]/75 to-[#9b7419]/75"
              />
            </div>

            <p className="mt-3 text-center text-[13px] sm:text-[14px] font-medium tracking-[0.14em] uppercase text-ink-muted/80">
              Direito Previdenciário · ES &amp; PA
            </p>
          </div>

          {/* Ícone discreto lateral no desktop (ref. hero-ref-6) */}
          <div className="hidden xl:flex flex-col items-center gap-3 absolute right-6 top-1/2 -translate-y-1/2">
            <span aria-hidden="true" className="w-px h-10 bg-bordo/25" />
            <a
              aria-label={`Instagram ${SITE.instagramHandle}`}
              className="w-9 h-9 rounded-full bg-paper/80 border border-bordo/15 text-bordo hover:bg-bordo hover:text-gold-champagne flex items-center justify-center transition-colors duration-150"
              href={SITE.instagramUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <span aria-hidden="true" className="w-px h-10 bg-bordo/25" />
          </div>
        </div>

        {/* Enquadramento mobile dedicado: mostra as duas poltronas centralizadas e nítidas */}
        {!photoMissing && (
          <div className="lg:hidden relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden">
            <img
              alt="Dra. Brena Ferreguete e Dra. Eliane Gregório sentadas em poltronas de couro caramelo em estúdio claro, olhando diretamente para a câmera"
              className="w-full h-full object-cover object-[78%_30%]"
              onError={() => setPhotoMissing(true)}
              src="/assets/advogadas.jpg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14"
              style={{
                background:
                  "linear-gradient(to bottom, #dfd8d0 0%, rgba(223, 216, 208, 0) 100%)",
              }}
            />
          </div>
        )}
      </div>

      {/* FAIXA INSTITUCIONAL BORDÔ NA BASE DO HERO (ref. Inmigración Simple) */}
      <div className="w-full bg-bordo text-paper border-y border-gold-imperial/35">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-9 sm:py-11 text-center space-y-3">
          <p className="font-serif text-[26px] sm:text-[32px] font-semibold text-gold-champagne leading-tight">
            {SITE.lawyers}
          </p>
          <p className="text-[18px] sm:text-[19px] text-white/95 leading-relaxed max-w-[58ch] mx-auto">
            Orientação em Direito Previdenciário desde {SITE.foundedYear} para
            moradores do Espírito Santo e do Pará — aposentadoria, revisão de
            valores e benefícios do INSS.
          </p>
          <p className="text-[16px] sm:text-[17px] text-gold-champagne/95 pt-1 font-medium">
            ES: <strong className="text-white">{UNITS.ES.phoneDisplay}</strong>
            <span aria-hidden="true" className="mx-3 text-gold-imperial/60">
              |
            </span>
            PA: <strong className="text-white">{UNITS.PA.phoneDisplay}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
