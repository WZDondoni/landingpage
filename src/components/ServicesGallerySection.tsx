"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/data/site";
import { Reveal } from "./Reveal";
import { useWhatsAppSelector } from "./WhatsAppContext";

export function ServicesGallerySection() {
  const { openSelector } = useWhatsAppSelector();
  const [perView, setPerView] = useState<1 | 2 | 3>(3);
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updatePerView = () => {
      const next: 1 | 2 | 3 =
        window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      setPerView(next);
      setIndex((prev) => Math.min(prev, Math.max(0, SERVICES.length - next)));
    };

    updatePerView();
    window.addEventListener("resize", updatePerView, { passive: true });
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const maxIndex = Math.max(0, SERVICES.length - perView);
  const canPrev = index > 0;
  const canNext = index < maxIndex;

  const handlePrev = () => {
    setIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const handleNext = () => {
    setIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) < 42) return;
    if (diff > 0 && canNext) {
      setIndex((prev) => Math.min(maxIndex, prev + 1));
    } else if (diff < 0 && canPrev) {
      setIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const progressWidthPct = ((index + perView) / SERVICES.length) * 100;

  return (
    <section
      className="w-full bg-bordo-dark text-paper py-20 md:py-24 border-b border-gold-imperial/25 overflow-x-clip"
      id="servicos"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Cabeçalho centralizado editorial (ref. vídeo Sophie 00:07 / Opção 2) */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.28em] text-gold-champagne/90">
              Direito Previdenciário
            </p>
            <h2 className="font-monogram font-medium uppercase tracking-[0.05em] leading-[1.12] text-[32px] sm:text-[44px] text-white">
              Áreas{" "}
              <span className="font-serif italic lowercase font-normal tracking-normal text-gold-champagne">
                de
              </span>{" "}
              Atuação
            </h2>
          </div>
        </Reveal>

        {/* Galeria editorial fotográfica em carrossel */}
        <Reveal delayMs={80}>
          <div className="relative md:px-12 lg:px-14">
            {/* Seta esquerda (desktop/tablet) */}
            <button
              aria-label="Ver área de atuação anterior"
              className="hidden md:flex items-center justify-center absolute left-0 top-[36%] -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-gold-imperial/45 text-gold-champagne hover:bg-gold-imperial/15 hover:border-gold-imperial hover:text-white transition-all duration-200 cursor-pointer"
              onClick={handlePrev}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path
                  d="M15 19l-7-7 7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Seta direita (desktop/tablet) */}
            <button
              aria-label="Ver próxima área de atuação"
              className="hidden md:flex items-center justify-center absolute right-0 top-[36%] -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-gold-imperial/45 text-gold-champagne hover:bg-gold-imperial/15 hover:border-gold-imperial hover:text-white transition-all duration-200 cursor-pointer"
              onClick={handleNext}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path
                  d="M9 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Pista deslizante com 3 cartões no desktop, 2 no tablet, 1 no mobile */}
            <div
              className="overflow-hidden -mx-3 lg:-mx-4"
              onTouchEnd={handleTouchEnd}
              onTouchStart={handleTouchStart}
            >
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  transform: `translate3d(-${(index * 100) / perView}%, 0, 0)`,
                }}
              >
                {SERVICES.map((service) => (
                  <div
                    className="px-3 lg:px-4 shrink-0"
                    key={service.number}
                    style={{ width: `${100 / perView}%` }}
                  >
                    <article className="group h-full flex flex-col">
                      {/* Moldura fotográfica vertical editorial */}
                      <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-bordo-velvet">
                        <img
                          alt={service.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          loading="lazy"
                          src={service.imageSrc}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2c0b13]/85 via-[#2c0b13]/25 to-transparent"
                        />
                      </div>

                      {/* Número serifado dourado sobreposto na base da fotografia */}
                      <div className="-mt-10 sm:-mt-11 relative z-10 flex-1 flex flex-col justify-between">
                        <div>
                          <span
                            aria-hidden="true"
                            className="block font-serif text-[58px] sm:text-[66px] leading-[0.85] font-normal text-gold-champagne/90 tracking-[-0.02em] select-none drop-shadow-[0_4px_12px_rgba(44,11,19,0.55)]"
                          >
                            {service.number}
                          </span>

                          <h3 className="mt-3 font-monogram text-[20px] sm:text-[22px] font-medium uppercase tracking-[0.04em] text-white leading-snug">
                            {service.title}
                          </h3>

                          <p className="mt-2.5 text-[16px] sm:text-[17px] text-white/80 leading-relaxed">
                            {service.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-1">
                          <button
                            className="group/btn inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold-champagne hover:text-white transition-colors duration-200 cursor-pointer py-1"
                            onClick={openSelector}
                            type="button"
                          >
                            <span>Solicitar orientação</span>
                            <span
                              aria-hidden="true"
                              className="text-gold-imperial transition-transform duration-300 group-hover/btn:translate-x-1.5"
                            >
                              →
                            </span>
                          </button>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            {/* Navegação mobile compacta + barra editorial 01 ——— 05 */}
            <div className="mt-10 sm:mt-12 flex flex-col items-center gap-5">
              {/* Setas móveis visíveis apenas em telas < md */}
              <div className="flex md:hidden items-center gap-4">
                <button
                  aria-label="Ver área de atuação anterior"
                  className="w-11 h-11 rounded-full border border-gold-imperial/45 text-gold-champagne hover:bg-gold-imperial/15 flex items-center justify-center transition-colors cursor-pointer"
                  onClick={handlePrev}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4"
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
                <span className="text-[13px] font-semibold tracking-[0.2em] text-gold-champagne">
                  0{index + 1} / 0{SERVICES.length}
                </span>
                <button
                  aria-label="Ver próxima área de atuação"
                  className="w-11 h-11 rounded-full border border-gold-imperial/45 text-gold-champagne hover:bg-gold-imperial/15 flex items-center justify-center transition-colors cursor-pointer"
                  onClick={handleNext}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4"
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
              </div>

              {/* Barra editorial 01 ——— 05 */}
              <div className="hidden md:flex items-center gap-4 w-full max-w-[260px]">
                <span className="text-[12px] font-semibold tracking-[0.18em] text-gold-champagne/90 whitespace-nowrap">
                  0{index + 1}
                </span>
                <div className="relative flex-1 h-px bg-gold-imperial/25 overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gold-imperial transition-all duration-500 ease-out"
                    style={{ width: `${progressWidthPct}%` }}
                  />
                </div>
                <span className="text-[12px] font-semibold tracking-[0.18em] text-gold-champagne/70 whitespace-nowrap">
                  0{SERVICES.length}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
