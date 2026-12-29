"use client";

import { useState } from "react";
import {
  SIMULATOR_AGES,
  SIMULATOR_NEEDS,
  UNITS,
  type SimulatorNeedOption,
  type StateCode,
} from "@/data/site";
import { triggerWhatsAppConversion } from "@/lib/tracking";
import { FlagES, FlagPA, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function RightsSimulator() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedNeed, setSelectedNeed] = useState<SimulatorNeedOption | null>(
    null
  );
  const [selectedAge, setSelectedAge] = useState<string | null>(null);
  const [selectedUf, setSelectedUf] = useState<StateCode | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;
  const activeUnit = selectedUf ? UNITS[selectedUf] : null;

  const handleStep1Next = () => {
    if (!selectedNeed) {
      setErrorMessage(
        "Selecione uma das opções acima para avançar para o Passo 2."
      );
      return;
    }
    setErrorMessage(null);
    setStep(2);
  };

  const handleStep2Next = () => {
    if (!selectedAge || !selectedUf) {
      setErrorMessage(
        "Selecione sua faixa de idade e o seu estado (ES ou PA) para ver o resumo."
      );
      return;
    }
    setErrorMessage(null);
    setStep(3);
  };

  const handleFinalWhatsApp = () => {
    if (!selectedUf) {
      setErrorMessage(
        "Selecione o seu estado (Espírito Santo ou Pará) antes de continuar."
      );
      return;
    }
    setErrorMessage(null);
    triggerWhatsAppConversion(selectedUf);
  };

  return (
    <section
      className="w-full bg-canvas-deep border-b border-rule/80 py-16 md:py-24"
      id="simulador"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-10 space-y-3">
            <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.26em] text-gold">
              Triagem inicial em 3 passos
            </p>
            <h2 className="font-monogram font-medium text-bordo uppercase tracking-[0.04em] leading-[1.15] text-[30px] sm:text-[40px]">
              Simulador{" "}
              <span className="font-serif italic lowercase font-normal tracking-normal text-gold">
                de
              </span>{" "}
              Direitos
            </h2>
            <p className="text-[18px] sm:text-[19px] text-ink-muted max-w-[50ch] mx-auto">
              Responda a poucas perguntas para organizar a sua situação antes de
              conversar com uma advogada no WhatsApp.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
        <div className="bg-paper rounded-2xl border border-rule/90 shadow-[0_20px_50px_-30px_rgba(74,21,33,0.28)] overflow-hidden">
          {/* Cabeçalho oficial bordô com barra de progresso dourada (DESIGN.md) */}
          <div className="bg-bordo text-paper px-6 sm:px-9 pt-6 pb-5 border-b-2 border-gold-imperial/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[17px] font-semibold text-gold-champagne">
                Passo {step} de 3
              </span>
              <span className="text-[15px] text-white/90">
                Leva menos de 1 minuto
              </span>
            </div>
            <div
              aria-label={`Progresso do simulador: passo ${step} de 3`}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={progressPercent}
              className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden"
              role="progressbar"
            >
              <div
                className="h-full bg-gold-imperial rounded-full transition-transform duration-200 origin-left"
                style={{ transform: `scaleX(${progressPercent / 100})` }}
              />
            </div>
          </div>

          <div className="p-6 sm:p-9 space-y-7">
            {/* PASSO 1 */}
            {step === 1 && (
              <div className="step-enter space-y-5">
                <h3 className="font-serif text-[24px] sm:text-[26px] font-semibold text-bordo leading-snug">
                  1. O que você precisa resolver hoje?
                </h3>

                <div
                  aria-label="O que você precisa resolver hoje?"
                  className="grid grid-cols-1 gap-3.5"
                  role="radiogroup"
                >
                  {SIMULATOR_NEEDS.map((option) => {
                    const isSelected = selectedNeed?.id === option.id;
                    return (
                      <button
                        aria-checked={isSelected}
                        className={`text-left min-h-[64px] px-5 py-4 rounded-xl border-2 transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer ${
                          isSelected
                            ? "border-bordo bg-blush text-bordo"
                            : "border-rule bg-paper text-ink hover:border-bordo hover:bg-blush/60"
                        }`}
                        key={option.id}
                        onClick={() => {
                          setSelectedNeed(option);
                          setErrorMessage(null);
                        }}
                        role="radio"
                        type="button"
                      >
                        <span>
                          <span className="block text-[18px] font-semibold leading-snug">
                            {option.label}
                          </span>
                          <span className="block text-[15px] text-ink-muted mt-0.5">
                            {option.shortHint}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center ${
                            isSelected
                              ? "border-bordo bg-bordo"
                              : "border-ink-muted/45 bg-paper"
                          }`}
                        >
                          {isSelected && (
                            <span className="w-2.5 h-2.5 rounded-full bg-gold-imperial block" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[16px] text-ink-muted">
                    Próximo passo: sua faixa de idade e seu estado (ES ou PA).
                  </p>
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-lg bg-bordo hover:bg-bordo-hover text-white font-semibold text-[18px] transition-colors duration-150 cursor-pointer"
                    onClick={handleStep1Next}
                    type="button"
                  >
                    <span>Continuar</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            )}

            {/* PASSO 2 */}
            {step === 2 && (
              <div className="step-enter space-y-7">
                <div className="space-y-4">
                  <h3 className="font-serif text-[24px] sm:text-[26px] font-semibold text-bordo leading-snug">
                    2. Qual é a sua faixa de idade?
                  </h3>
                  <div
                    aria-label="Qual é a sua faixa de idade?"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                    role="radiogroup"
                  >
                    {SIMULATOR_AGES.map((age) => {
                      const isSelected = selectedAge === age;
                      return (
                        <button
                          aria-checked={isSelected}
                          className={`text-left min-h-[56px] px-5 py-3.5 rounded-xl border-2 transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer ${
                            isSelected
                              ? "border-bordo bg-blush text-bordo"
                              : "border-rule bg-paper text-ink hover:border-bordo hover:bg-blush/60"
                          }`}
                          key={age}
                          onClick={() => {
                            setSelectedAge(age);
                            setErrorMessage(null);
                          }}
                          role="radio"
                          type="button"
                        >
                          <span className="text-[18px] font-semibold">
                            {age}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center ${
                              isSelected
                                ? "border-bordo bg-bordo"
                                : "border-ink-muted/45 bg-paper"
                            }`}
                          >
                            {isSelected && (
                              <span className="w-2.5 h-2.5 rounded-full bg-gold-imperial block" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-serif text-[24px] sm:text-[26px] font-semibold text-bordo leading-snug">
                    Em qual estado você mora?
                  </h3>
                  <div
                    aria-label="Em qual estado você mora?"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                    role="radiogroup"
                  >
                    {(["ES", "PA"] as const).map((uf) => {
                      const unit = UNITS[uf];
                      const isSelected = selectedUf === uf;
                      return (
                        <button
                          aria-checked={isSelected}
                          className={`text-left min-h-[64px] px-5 py-4 rounded-xl border-2 transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer ${
                            isSelected
                              ? "border-bordo bg-blush text-bordo"
                              : "border-rule bg-paper text-ink hover:border-bordo hover:bg-blush/60"
                          }`}
                          key={uf}
                          onClick={() => {
                            setSelectedUf(uf);
                            setErrorMessage(null);
                          }}
                          role="radio"
                          type="button"
                        >
                          <span className="flex items-center gap-3">
                            {uf === "ES" ? <FlagES /> : <FlagPA />}
                            <span>
                              <span className="block text-[18px] font-semibold leading-tight">
                                {unit.name}
                              </span>
                              <span className="block text-[15px] text-ink-muted mt-0.5">
                                {unit.city}
                              </span>
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center ${
                              isSelected
                                ? "border-bordo bg-bordo"
                                : "border-ink-muted/45 bg-paper"
                            }`}
                          >
                            {isSelected && (
                              <span className="w-2.5 h-2.5 rounded-full bg-gold-imperial block" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-rule flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-lg border-2 border-bordo text-bordo font-semibold text-[18px] hover:bg-blush transition-colors duration-150 cursor-pointer"
                    onClick={() => {
                      setErrorMessage(null);
                      setStep(1);
                    }}
                    type="button"
                  >
                    <span aria-hidden="true">←</span>
                    <span>Voltar</span>
                  </button>
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-lg bg-bordo hover:bg-bordo-hover text-white font-semibold text-[18px] transition-colors duration-150 cursor-pointer"
                    onClick={handleStep2Next}
                    type="button"
                  >
                    <span>Ver resumo</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            )}

            {/* PASSO 3 */}
            {step === 3 && selectedNeed && activeUnit && (
              <div className="step-enter space-y-6">
                <h3 className="font-serif text-[24px] sm:text-[26px] font-semibold text-bordo leading-snug">
                  3. Tudo pronto para falar com uma advogada
                </h3>

                {/* Orientação prévia sóbria (personalizada por opção, 100% OAB) */}
                <div className="rounded-xl bg-blush border-l-4 border-l-bordo border border-rule p-5 sm:p-6 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-[15px] font-semibold text-gold">
                      Orientação inicial — {selectedNeed.guidanceTitle}
                    </p>
                    <p className="text-[18px] text-ink leading-relaxed">
                      {selectedNeed.guidanceText}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-rule">
                    <div>
                      <dt className="text-[15px] text-ink-muted">Situação</dt>
                      <dd className="text-[17px] font-semibold text-bordo mt-0.5">
                        {selectedNeed.label}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[15px] text-ink-muted">
                        Faixa de idade
                      </dt>
                      <dd className="text-[17px] font-semibold text-bordo mt-0.5">
                        {selectedAge}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[15px] text-ink-muted">
                        Equipe de atendimento
                      </dt>
                      <dd className="text-[17px] font-semibold text-bordo mt-0.5">
                        {activeUnit.name} — {activeUnit.phoneDisplay}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-lg border-2 border-bordo text-bordo font-semibold text-[18px] hover:bg-blush transition-colors duration-150 cursor-pointer"
                    onClick={() => {
                      setErrorMessage(null);
                      setStep(2);
                    }}
                    type="button"
                  >
                    <span aria-hidden="true">←</span>
                    <span>Alterar respostas</span>
                  </button>

                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-[56px] px-7 rounded-lg bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-[18px] shadow-sm transition-colors duration-150 cursor-pointer"
                    data-simulador-cta="whatsapp"
                    id="btn-falar-advogada"
                    onClick={handleFinalWhatsApp}
                    type="button"
                  >
                    <WhatsAppIcon className="w-6 h-6" />
                    <span>Falar no WhatsApp</span>
                  </button>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                className="rounded-xl bg-blush border-2 border-bordo p-4 text-ink text-[17px] font-medium"
                role="status"
              >
                {errorMessage}
              </div>
            )}
          </div>

          <div className="bg-canvas border-t border-rule px-6 py-3.5 text-center">
            <p className="text-[15px] text-ink-muted">
              Atendimento em conformidade com o Provimento 205/2021 da OAB.
            </p>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
