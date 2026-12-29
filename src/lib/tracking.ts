import { UNITS, type StateCode } from "@/data/site";

export const GA4_ID = "G-C5B13WDPXH";
export const GOOGLE_ADS_ID = "AW-17741704164";
export const CONVERSION_SEND_TO = "AW-17741704164/HFrPCLuf5MAdEOTX84tC";
export const WHATSAPP_INITIAL_MESSAGE = "Oi, preciso de uma advogada.";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Dispara a única ação de conversão "Contato" (AW-17741704164/HFrPCLuf5MAdEOTX84tC)
 * com event_callback, fallback de 800 ms e trava de abertura única, antes de abrir o WhatsApp.
 */
export function triggerWhatsAppConversion(uf: StateCode): boolean {
  const unit = UNITS[uf];
  if (!unit || typeof window === "undefined") {
    return false;
  }

  const whatsappUrl = `https://wa.me/${unit.phoneDigits}?text=${encodeURIComponent(
    WHATSAPP_INITIAL_MESSAGE
  )}`;

  let opened = false;

  const openWhatsApp = () => {
    if (opened) return;
    opened = true;
    const win = window.open(whatsappUrl, "_blank");
    if (!win) {
      window.location.href = whatsappUrl;
    }
  };

  const fallbackTimer = window.setTimeout(openWhatsApp, 800);

  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: CONVERSION_SEND_TO,
      value: 1.0,
      currency: "BRL",
      event_callback: () => {
        window.clearTimeout(fallbackTimer);
        openWhatsApp();
      },
    });
  } else {
    window.clearTimeout(fallbackTimer);
    openWhatsApp();
  }

  return true;
}
