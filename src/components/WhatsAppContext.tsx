"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { UNITS, type StateCode } from "@/data/site";
import { triggerWhatsAppConversion, WHATSAPP_INITIAL_MESSAGE } from "@/lib/tracking";
import { FlagES, FlagPA, WhatsAppIcon } from "./Icons";

interface WhatsAppContextValue {
  openSelector: () => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export function useWhatsAppSelector() {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error("useWhatsAppSelector deve ser usado dentro de WhatsAppProvider");
  }
  return ctx;
}

export function WhatsAppButton({
  label = "Falar no WhatsApp",
  className = "",
  size = "default",
}: {
  label?: string;
  className?: string;
  size?: "compact" | "default" | "large";
}) {
  const { openSelector } = useWhatsAppSelector();

  const sizeClasses =
    size === "compact"
      ? "min-h-[46px] px-4 text-[16px] gap-2"
      : size === "large"
      ? "min-h-[56px] px-7 text-[18px] gap-3"
      : "min-h-[52px] px-6 text-[17px] gap-2.5";

  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold shadow-sm transition-colors duration-150 cursor-pointer ${sizeClasses} ${className}`}
      onClick={openSelector}
      type="button"
    >
      <WhatsAppIcon className={size === "large" ? "w-6 h-6" : "w-5 h-5"} />
      <span>{label}</span>
    </button>
  );
}

export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const firstOptionRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openSelector = useCallback(() => {
    if (typeof document !== "undefined") {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    }
    setIsOpen(true);
  }, []);

  const closeSelector = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => {
      previousFocusRef.current?.focus();
    }, 0);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    firstOptionRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSelector();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeSelector]);

  const handleChooseUnit = (uf: StateCode) => {
    closeSelector();
    triggerWhatsAppConversion(uf);
  };

  return (
    <WhatsAppContext.Provider value={{ openSelector }}>
      {children}

      {/* Botão verde de WhatsApp sempre visível (fixo) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          aria-label="Escolher unidade ES ou PA para falar no WhatsApp"
          className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-5 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-[17px] shadow-lg border-2 border-paper transition-colors duration-150 cursor-pointer"
          onClick={openSelector}
          type="button"
        >
          <WhatsAppIcon className="w-6 h-6" />
          <span>Falar no WhatsApp</span>
        </button>
      </div>

      {/* Seletor limpo ES / PA — só abre ao clicar; dispara a mesma ação Contato */}
      {isOpen && (
        <div
          aria-labelledby="wa-selector-title"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-ink/55 p-4 flex items-end sm:items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSelector();
          }}
          role="dialog"
        >
          <div className="step-enter w-full max-w-md bg-paper rounded-2xl border border-rule shadow-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-rule flex items-start justify-between gap-4 bg-blush">
              <div>
                <h2
                  className="font-serif text-[24px] font-semibold text-bordo leading-tight"
                  id="wa-selector-title"
                >
                  Escolha seu estado
                </h2>
                <p className="text-[16px] text-ink-muted mt-1">
                  Toque abaixo para abrir o WhatsApp com nossa equipe.
                </p>
              </div>
              <button
                aria-label="Fechar seletor"
                className="min-h-[44px] min-w-[44px] rounded-lg border border-rule bg-paper text-ink font-semibold text-[18px] hover:bg-canvas-deep flex items-center justify-center shrink-0 cursor-pointer"
                onClick={closeSelector}
                type="button"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-3.5">
              <button
                className="w-full min-h-[68px] px-5 py-4 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white text-left flex items-center justify-between gap-4 shadow-sm transition-colors duration-150 cursor-pointer"
                onClick={() => handleChooseUnit("ES")}
                ref={firstOptionRef}
                type="button"
              >
                <span className="flex items-center gap-3.5">
                  <FlagES />
                  <span>
                    <span className="block text-[18px] font-semibold leading-tight">
                      {UNITS.ES.name}
                    </span>
                    <span className="block text-[15px] text-white/90 mt-0.5">
                      {UNITS.ES.city} · {UNITS.ES.phoneDisplay}
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className="text-[20px] font-semibold">
                  →
                </span>
              </button>

              <button
                className="w-full min-h-[68px] px-5 py-4 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white text-left flex items-center justify-between gap-4 shadow-sm transition-colors duration-150 cursor-pointer"
                onClick={() => handleChooseUnit("PA")}
                type="button"
              >
                <span className="flex items-center gap-3.5">
                  <FlagPA />
                  <span>
                    <span className="block text-[18px] font-semibold leading-tight">
                      {UNITS.PA.name}
                    </span>
                    <span className="block text-[15px] text-white/90 mt-0.5">
                      {UNITS.PA.city} · {UNITS.PA.phoneDisplay}
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className="text-[20px] font-semibold">
                  →
                </span>
              </button>

              <p className="text-[14px] text-ink-muted text-center pt-1">
                Mensagem inicial pronta: “{WHATSAPP_INITIAL_MESSAGE}”
              </p>
            </div>
          </div>
        </div>
      )}
    </WhatsAppContext.Provider>
  );
}
