"use client";

import { useWhatsAppSelector } from "./WhatsAppContext";

export function EditorialWhatsAppTrigger({
  label,
  variant = "dark-outline",
  className = "",
}: {
  label: string;
  variant?: "dark-outline" | "dark-link" | "light-outline";
  className?: string;
}) {
  const { openSelector } = useWhatsAppSelector();

  if (variant === "dark-link") {
    return (
      <button
        className={`group inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold-champagne hover:text-white transition-colors duration-200 cursor-pointer ${className}`}
        onClick={openSelector}
        type="button"
      >
        <span>{label}</span>
        <span
          aria-hidden="true"
          className="text-gold-imperial transition-transform duration-300 group-hover:translate-x-1.5"
        >
          →
        </span>
      </button>
    );
  }

  if (variant === "light-outline") {
    return (
      <button
        className={`group inline-flex items-center justify-center gap-3 min-h-[52px] px-7 border border-bordo/60 text-bordo hover:bg-bordo hover:text-paper text-[14px] font-semibold uppercase tracking-[0.16em] transition-colors duration-250 cursor-pointer ${className}`}
        onClick={openSelector}
        type="button"
      >
        <span>{label}</span>
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1.5"
        >
          →
        </span>
      </button>
    );
  }

  return (
    <button
      className={`group inline-flex items-center justify-center gap-3 min-h-[52px] px-7 bg-[#8c6b32]/90 hover:bg-[#a6803e] text-white border border-gold-imperial/40 text-[14px] font-semibold uppercase tracking-[0.16em] transition-colors duration-250 cursor-pointer ${className}`}
      onClick={openSelector}
      type="button"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1.5"
      >
        →
      </span>
    </button>
  );
}
