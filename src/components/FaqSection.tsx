"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/site";
import { Reveal } from "./Reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="w-full bg-canvas py-20 md:py-28"
      id="duvidas"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.26em] text-gold">
              Esclarecimentos iniciais
            </p>
            <h2 className="font-monogram font-medium text-bordo uppercase tracking-[0.04em] leading-[1.15] text-[28px] sm:text-[38px]">
              Dúvidas{" "}
              <span className="font-serif italic lowercase font-normal tracking-normal text-gold">
                antes de
              </span>{" "}
              falar conosco
            </h2>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="divide-y divide-rule border-t border-b border-rule">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div className="py-5 sm:py-6" key={item.question}>
                  <h3>
                    <button
                      aria-controls={panelId}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-center justify-between gap-5 min-h-[48px] text-[19px] sm:text-[20px] font-semibold text-bordo hover:text-bordo-hover transition-colors duration-200 cursor-pointer"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      type="button"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={`relative w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-300 ${
                          isOpen
                            ? "bg-bordo text-gold-champagne border-bordo"
                            : "bg-paper text-gold border-bordo/20"
                        }`}
                      >
                        <span className="block w-3.5 h-[1.75px] rounded-full bg-current" />
                        <span
                          className={`absolute block w-[1.75px] h-3.5 rounded-full bg-current transition-all duration-300 ${
                            isOpen
                              ? "rotate-90 scale-y-0 opacity-0"
                              : "rotate-0 scale-y-100 opacity-100"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                    id={panelId}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3.5 pr-8 text-[18px] text-ink-muted leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
