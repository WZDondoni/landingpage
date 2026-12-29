"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/data/site";
import { FgMonogram } from "./Icons";
import { Reveal } from "./Reveal";

const FRAME_COUNT = 96;

function getFrameSrc(idx: number) {
  return `/assets/hero-frames/frame-${String(idx).padStart(2, "0")}.webp?v=2`;
}

function buildPriorityOrder(count: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const push = (i: number) => {
    if (i >= 0 && i < count && !seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };
  // Quadros-chave primeiro para resposta imediata mesmo se o usuário rolar antes de terminar o pré-carregamento
  push(0);
  push(count - 1);
  for (const step of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < count; i += step) {
      push(i);
    }
  }
  return order;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mobileSeatedRef = useRef<HTMLImageElement | null>(null);
  const mobileStandingRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (photoMissing) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let rafId = 0;
    let lastTime = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastDrawnFrame = -1;
    let lastCanvasW = 0;
    let lastCanvasH = 0;

    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);

    const findNearestLoaded = (desired: number): HTMLImageElement | null => {
      if (frames[desired]) return frames[desired];
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        if (desired - offset >= 0 && frames[desired - offset]) {
          return frames[desired - offset];
        }
        if (desired + offset < FRAME_COUNT && frames[desired + offset]) {
          return frames[desired + offset];
        }
      }
      return null;
    };

    const drawDesktopFrame = (progress: number, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelW = Math.round(rect.width * dpr);
      const pixelH = Math.round(rect.height * dpr);

      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
        lastCanvasW = pixelW;
        lastCanvasH = pixelH;
        force = true;
      }

      const frameIdx = Math.max(
        0,
        Math.min(FRAME_COUNT - 1, Math.round(progress * (FRAME_COUNT - 1)))
      );

      if (!force && frameIdx === lastDrawnFrame && lastCanvasW === pixelW && lastCanvasH === pixelH) {
        return;
      }

      const img = findNearestLoaded(frameIdx);
      if (!img || !img.naturalWidth) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const coverScale = Math.max(
        pixelW / img.naturalWidth,
        pixelH / img.naturalHeight
      );
      const drawW = img.naturalWidth * coverScale;
      const drawH = img.naturalHeight * coverScale;

      // Ancorado no topo (posY = 0) abaixo da barra do menu para preservar respiro acima das cabeças
      const posX = 0.84;
      const posY = 0;
      const offsetX = (pixelW - drawW) * posX;
      const offsetY = (pixelH - drawH) * posY;

      ctx.clearRect(0, 0, pixelW, pixelH);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      lastDrawnFrame = frameIdx;
    };

    const applyMobileProgress = (progress: number) => {
      const t = smoothstep(0.05, 0.76, progress);
      const seatedOpacity = String(1 - t);
      const standingOpacity = String(t);

      const isMobile = window.innerWidth < 768;
      const mobileSeatedBase = isMobile ? 1.06 : 1.02;
      const mobileStandingBase = isMobile ? 1.15 : 1.06;

      const mobileSeatedTransform = prefersReduced
        ? `scale(${mobileSeatedBase})`
        : `translate3d(0, ${(-16 * t).toFixed(2)}px, 0) scale(${(
            mobileSeatedBase +
            0.03 * t
          ).toFixed(4)})`;
      const mobileStandingTransform = prefersReduced
        ? `scale(${mobileStandingBase})`
        : `translate3d(0, ${(28 * (1 - t)).toFixed(2)}px, 0) scale(${(
            mobileStandingBase -
            0.03 * (1 - t)
          ).toFixed(4)})`;

      if (mobileSeatedRef.current) {
        mobileSeatedRef.current.style.opacity = seatedOpacity;
        mobileSeatedRef.current.style.transform = mobileSeatedTransform;
      }
      if (mobileStandingRef.current) {
        mobileStandingRef.current.style.opacity = standingOpacity;
        mobileStandingRef.current.style.transform = mobileStandingTransform;
      }
    };

    const readScrollTarget = () => {
      const runway = runwayRef.current;
      if (!runway) return 0;

      const rect = runway.getBoundingClientRect();
      const isDesktop = window.innerWidth >= 1024;
      const maxScroll = isDesktop
        ? Math.max(1, rect.height - window.innerHeight)
        : 260;
      const raw = Math.max(0, Math.min(1, -rect.top / maxScroll));

      if (!isDesktop) return raw;
      // No desktop, conclui a subida até ~86% da pista e segura o retrato de busto estável antes de soltar o sticky
      return Math.max(0, Math.min(1, (raw - 0.02) / 0.84));
    };

    const tick = (now: number) => {
      rafId = 0;
      const isDesktop = window.innerWidth >= 1024;

      if (!isDesktop) {
        currentProgress = targetProgress;
        applyMobileProgress(currentProgress);
        return;
      }

      if (prefersReduced) {
        currentProgress = 0;
        drawDesktopFrame(0, false);
        return;
      }

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        lastTime = 0;
        drawDesktopFrame(currentProgress, false);
      } else {
        // Amortecimento viscoso independente da taxa de atualização (fluido em 60Hz, 120Hz e 144Hz)
        const alpha = 1 - Math.exp(-8.5 * dt);
        currentProgress += diff * alpha;
        drawDesktopFrame(currentProgress, false);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      targetProgress = readScrollTarget();
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Pré-carregamento progressivo em lotes SOMENTE no desktop (mobile não baixa os 48 frames)
    const preloadDesktopFrames = () => {
      if (prefersReduced || window.innerWidth < 1024) return;

      const queue = buildPriorityOrder(FRAME_COUNT);
      let cursor = 0;
      const CONCURRENCY = 6;

      const loadNext = () => {
        if (cancelled || cursor >= queue.length) return;
        const idx = queue[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (cancelled) return;
          frames[idx] = img;
          if (idx === 0) {
            setCanvasReady(true);
            drawDesktopFrame(currentProgress, true);
          } else {
            const activeIdx = Math.round(currentProgress * (FRAME_COUNT - 1));
            if (Math.abs(activeIdx - idx) <= 3) {
              drawDesktopFrame(currentProgress, true);
            }
          }
          loadNext();
        };
        img.onerror = () => {
          loadNext();
        };
        img.src = getFrameSrc(idx);
      };

      for (let i = 0; i < CONCURRENCY; i++) {
        loadNext();
      }
    };

    let desktopPreloadStarted = false;
    const ensureDesktopPreload = () => {
      if (!desktopPreloadStarted && window.innerWidth >= 1024) {
        desktopPreloadStarted = true;
        preloadDesktopFrames();
      }
    };

    const onResize = () => {
      ensureDesktopPreload();
      targetProgress = readScrollTarget();
      currentProgress = targetProgress;
      if (window.innerWidth >= 1024) {
        drawDesktopFrame(currentProgress, true);
      } else {
        applyMobileProgress(currentProgress);
      }
    };

    ensureDesktopPreload();
    targetProgress = readScrollTarget();
    currentProgress = targetProgress;
    if (window.innerWidth >= 1024) {
      drawDesktopFrame(currentProgress, true);
    } else {
      applyMobileProgress(currentProgress);
    }

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", onResize);
    };
  }, [photoMissing]);

  return (
    <section className="relative w-full" id="inicio">
      {/* PISTA DE ROLAGEM DO HERO: fixa no desktop para scrubbing fluido em 96 frames (24fps) no scroll */}
      <div className="relative w-full lg:h-[280vh]" ref={runwayRef}>
        <div
          className="relative w-full overflow-hidden lg:sticky lg:top-0 lg:h-screen lg:min-h-[680px] lg:max-h-[1040px] lg:flex lg:flex-col lg:justify-center"
          style={{
            background:
              "linear-gradient(110deg, #d7cec5 0%, #e4ddd5 44%, #ede7e0 100%)",
          }}
        >
          {/* Camada fotográfica desktop posicionada abaixo do menu (top-[68px]) para preservar respiro acima das cabeças */}
          {!photoMissing && (
            <div
              className="hidden lg:block absolute top-[68px] inset-x-0 bottom-0 max-w-[1680px] mx-auto overflow-hidden"
              style={{
                maskImage: "linear-gradient(to bottom, transparent 0%, black 30px)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 30px)",
              }}
            >
              <img
                alt="Dra. Brena Ferreguete e Dra. Eliane Gregório em estúdio claro"
                className={`absolute inset-0 w-full h-full object-cover object-[84%_0%] transition-opacity duration-200 ${
                  canvasReady ? "opacity-0" : "opacity-100"
                }`}
                fetchPriority="high"
                onError={() => setPhotoMissing(true)}
                src="/assets/hero-frames/frame-00.webp?v=2"
              />
              <canvas
                aria-label="Dra. Brena Ferreguete e Dra. Eliane Gregório se levantando das poltronas conforme a rolagem da página"
                className={`absolute inset-0 w-full h-full block transition-opacity duration-200 ${
                  canvasReady ? "opacity-100" : "opacity-0"
                }`}
                ref={canvasRef}
                role="img"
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
          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-3 sm:pt-28 sm:pb-6 lg:pt-20 lg:pb-16 flex flex-col justify-center">
            {/* Marca d'água arquitetônica sutil do monograma FG na parede do estúdio */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none hidden lg:block absolute left-2 xl:left-4 top-1/2 -translate-y-1/2 text-bordo/[0.045]"
            >
              <FgMonogram className="w-[260px] h-[322px] xl:w-[290px] xl:h-[360px]" />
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
          </div>

          {/* Enquadramento mobile simétrico ultraleve (68 KB total, sem baixar os 48 frames no 4G) */}
          {!photoMissing && (
            <div className="lg:hidden relative w-full aspect-[10/9] sm:aspect-[16/10] overflow-hidden">
              <img
                alt="Dra. Brena Ferreguete e Dra. Eliane Gregório sentadas em poltronas de couro caramelo em estúdio claro"
                className="absolute inset-0 w-full h-full object-cover object-[100%_55%] origin-[100%_50%] will-change-[opacity,transform]"
                fetchPriority="high"
                onError={() => setPhotoMissing(true)}
                ref={mobileSeatedRef}
                src="/assets/advogadas.webp"
                style={{ opacity: 1 }}
              />
              <img
                alt="Dra. Brena Ferreguete e Dra. Eliane Gregório em pé, em retrato editorial de busto no mesmo estúdio claro"
                className="absolute inset-0 w-full h-full object-cover object-[100%_22%] origin-[100%_25%] will-change-[opacity,transform]"
                ref={mobileStandingRef}
                src="/assets/advogadas-busto.webp"
                style={{ opacity: 0 }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-10"
                style={{
                  background:
                    "linear-gradient(to bottom, #e2dbd3 0%, rgba(226, 219, 211, 0) 100%)",
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* ABERTURA EDITORIAL CENTRALIZADA + FAIXA DE CREDENCIAIS (ref. vídeo Sophie 00:03–00:04) */}
      <div className="w-full bg-canvas border-t border-rule/70">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-16 pb-14 sm:pt-20 sm:pb-16 text-center">
          <Reveal>
            <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.26em] text-gold mb-4">
              Advocacia Previdenciária · Espírito Santo &amp; Pará
            </p>
            <h2 className="font-monogram font-medium text-bordo uppercase tracking-[0.04em] leading-[1.14] text-[clamp(1.75rem,3.4vw,2.85rem)] max-w-[26ch] mx-auto">
              Orientação clara{" "}
              <span className="font-serif italic lowercase font-normal tracking-normal text-gold">
                para
              </span>{" "}
              a sua aposentadoria e benefícios do INSS
            </h2>
            <p className="mt-5 text-[18px] sm:text-[19px] text-ink-muted leading-relaxed max-w-[56ch] mx-auto">
              Analisamos seu histórico de contribuições urbano ou rural, revisão
              de valores e pedidos negados com atendimento próximo, direto e
              transparente.
            </p>

            <div className="mt-8 flex items-center justify-center">
              <a
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-[54px] px-9 border border-bordo/60 text-bordo hover:bg-bordo hover:text-paper text-[14px] sm:text-[15px] font-semibold uppercase tracking-[0.16em] transition-colors duration-250"
                href="#simulador"
              >
                <span>Responder simulador</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                >
                  →
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Faixa limpa de credenciais institucionais factuais (ref. Featured In 00:04) */}
        <div className="border-y border-rule/80 bg-paper/60">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-7 sm:py-8">
            <p className="text-center text-[12px] font-semibold uppercase tracking-[0.28em] text-ink-muted/75 mb-5">
              Atuação institucional
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 items-center text-center">
              <div className="font-monogram text-[17px] sm:text-[19px] tracking-[0.1em] text-bordo/90">
                Desde {SITE.foundedYear}
              </div>
              <div className="font-monogram text-[17px] sm:text-[19px] tracking-[0.1em] text-bordo/90">
                Vitória · ES
              </div>
              <div className="font-monogram text-[17px] sm:text-[19px] tracking-[0.1em] text-bordo/90">
                Goianésia · PA
              </div>
              <div className="font-monogram text-[17px] sm:text-[19px] tracking-[0.1em] text-bordo/90">
                Urbano &amp; Rural
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
