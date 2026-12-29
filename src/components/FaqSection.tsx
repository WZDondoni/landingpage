"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/site";
import { WhatsAppButton } from "./WhatsAppContext";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="max-w-4xl mx-auto px-5 sm:px-8 py-16 md:py-20"
      id="duvidas"
    >
      <div className="mb-10 space-y-2">
        <p className="text-[16px] font-semibold text-gold">
          Perguntas frequentes
        </p>
        <h2 className="font-serif text-[32px] sm:text-[40px] font-semibold text-bordo leading-[1.15]">
          Dúvidas antes de chamar no WhatsApp
        </h2>
      </div>

      <div className="divide-y divide-rule border-t border-b border-rule">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          return (
            <div className="py-5" key={item.question}>
              <h3>
                <button
                  aria-controls={panelId}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-center justify-between gap-4 min-h-[48px] text-[19px] sm:text-[20px] font-semibold text-bordo hover:text-bordo-hover transition-colors duration-150 cursor-pointer"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  type="button"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className={`text-[26px] leading-none text-gold font-normal shrink-0 transition-transform duration-150 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
              </h3>
              <div
                className={isOpen ? "block pt-3 pr-8" : "hidden"}
                id={panelId}
              >
                <p className="text-[18px] text-ink-muted leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-4">
        <p className="text-[19px] text-ink font-medium">
          Ficou com alguma dúvida sobre o seu benefício?
        </p>
        <WhatsAppButton label="Falar no WhatsApp" size="large" />
      </div>
    </section>
  );
}
