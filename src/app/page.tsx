import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { RightsSimulator } from "@/components/RightsSimulator";
import { WhatsAppButton } from "@/components/WhatsAppContext";
import { HOW_IT_WORKS, PROOF_FACTS, SERVICES } from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero editorial curto */}
      <Hero />

      {/* 2. Simulador de Direitos em destaque logo após o Hero (mesmo documento HTML) */}
      <RightsSimulator />

      {/* 3. Como funciona em 3 passos numerados grandes */}
      <section
        className="max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-20"
        id="como-funciona"
      >
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="text-[16px] font-semibold text-gold">
            Passo a passo simples
          </p>
          <h2 className="font-serif text-[32px] sm:text-[40px] font-semibold text-bordo leading-[1.15]">
            Como funciona o atendimento
          </h2>
          <p className="text-[18px] sm:text-[19px] text-ink-muted">
            Sem burocracia e sem termos difíceis: você entende cada etapa antes
            de tomar qualquer decisão.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 border-t border-rule pt-10">
          {HOW_IT_WORKS.map((item, idx) => (
            <li
              className={`space-y-3 ${
                idx > 0 ? "border-t border-rule pt-8 md:border-t-0 md:pt-0" : ""
              }`}
              key={item.number}
            >
              <span className="font-serif text-[48px] font-semibold text-gold leading-none block">
                {item.number}
              </span>
              <h3 className="font-serif text-[24px] font-semibold text-bordo">
                {item.title}
              </h3>
              <p className="text-[18px] text-ink-muted">{item.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <WhatsAppButton label="Falar no WhatsApp" size="large" />
        </div>
      </section>

      {/* 4. Serviços em seções curtas — lista editorial assimétrica sem cards de IA */}
      <section
        className="w-full border-t border-rule py-16 md:py-20 bg-paper"
        id="servicos"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <p className="text-[16px] font-semibold text-gold">
              Áreas previdenciárias
            </p>
            <h2 className="font-serif text-[32px] sm:text-[38px] font-semibold text-bordo leading-[1.15]">
              Em que podemos orientar você
            </h2>
            <p className="text-[18px] text-ink-muted">
              Atendimento focado em benefícios do INSS para trabalhadores
              urbanos e rurais.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-rule border-t border-b border-rule">
            {SERVICES.map((service) => (
              <article
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                key={service.number}
              >
                <span className="sm:col-span-2 font-serif text-[22px] font-semibold text-gold">
                  {service.number}
                </span>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-serif text-[25px] font-semibold text-bordo">
                    {service.title}
                  </h3>
                  <p className="text-[18px] text-ink-muted max-w-[58ch]">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Faixa discreta de provas (contida, 100% factual, bordô oficial + dourado) */}
      <section
        aria-label="Informações institucionais do escritório"
        className="w-full bg-bordo text-paper py-12 md:py-14 border-y border-gold-imperial/40"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 divide-y md:divide-y-0 md:divide-x divide-gold-imperial/35">
          {PROOF_FACTS.map((fact, idx) => (
            <div
              className={`space-y-1.5 ${
                idx === 0
                  ? "pt-0 md:pr-8"
                  : idx === 1
                  ? "pt-6 md:pt-0 md:px-8"
                  : "pt-6 md:pt-0 md:pl-8"
              }`}
              key={fact.label}
            >
              <p className="font-serif text-[32px] font-semibold text-gold-champagne leading-tight">
                {fact.label}
              </p>
              <p className="text-[18px] text-white/95">{fact.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQ curto expansível */}
      <FaqSection />
    </>
  );
}
