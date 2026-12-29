import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { PartnersSection } from "@/components/PartnersSection";
import { Reveal } from "@/components/Reveal";
import { RightsSimulator } from "@/components/RightsSimulator";
import { ServicesGallerySection } from "@/components/ServicesGallerySection";
import { HOW_IT_WORKS, SITE } from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero de estúdio + Abertura editorial centralizada + Credenciais */}
      <Hero />

      {/* 2. Simulador de Direitos em destaque logo na sequência (mesmo documento HTML) */}
      <RightsSimulator />

      {/* 3. Seção escura SOBRE AS SÓCIAS — apresentação individual com transição fluida */}
      <PartnersSection />

      {/* 4. Faixa clara de frase editorial (ref. vídeo 00:06 — posicionamento institucional OAB) */}
      <section className="w-full bg-canvas py-20 md:py-28 border-b border-rule/80">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <blockquote className="font-serif text-[26px] sm:text-[34px] md:text-[38px] font-normal text-bordo leading-[1.34] tracking-[-0.01em] max-w-[30ch] mx-auto">
              <span
                aria-hidden="true"
                className="text-gold/85 text-[1.2em] leading-none align-[-0.08em] mr-1 select-none"
              >
                &ldquo;
              </span>
              Entender o seu direito no INSS não precisa ser difícil. Cada
              história de trabalho merece análise técnica, calma e orientação
              transparente.
              <span
                aria-hidden="true"
                className="text-gold/85 text-[1.2em] leading-none align-[-0.08em] ml-1 select-none"
              >
                &rdquo;
              </span>
            </blockquote>
            <div className="mt-8 flex items-center justify-center gap-4">
              <span aria-hidden="true" className="w-10 h-px bg-gold/60" />
              <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.26em] text-ink-muted">
                {SITE.brandName} · Desde {SITE.foundedYear}
              </p>
              <span aria-hidden="true" className="w-10 h-px bg-gold/60" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Galeria editorial fotográfica ÁREAS DE ATUAÇÃO (ref. vídeo 00:07 / Opção 2) */}
      <ServicesGallerySection />

      {/* 6. Seção clara COMO FUNCIONA em 3 colunas editoriais com título misto (ref. vídeo 00:08–00:09) */}
      <section
        className="w-full bg-canvas py-20 md:py-28 border-b border-rule/80"
        id="como-funciona"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16 space-y-3">
              <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.28em] text-gold">
                Passo a passo simples
              </p>
              <h2 className="font-monogram font-medium uppercase tracking-[0.04em] leading-[1.14] text-[30px] sm:text-[42px] text-bordo">
                Como{" "}
                <span className="font-serif italic lowercase font-normal tracking-normal text-gold">
                  funciona
                </span>{" "}
                o atendimento
              </h2>
              <p className="text-[18px] sm:text-[19px] text-ink-muted max-w-[50ch] mx-auto">
                Sem burocracia e sem termos difíceis: você entende cada etapa
                antes de tomar qualquer decisão.
              </p>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {HOW_IT_WORKS.map((item, idx) => (
              <li key={item.number}>
                <Reveal
                  className="h-full border-t border-gold/55 pt-7 space-y-3.5"
                  delayMs={idx * 90}
                >
                  <span className="font-serif text-[48px] sm:text-[54px] font-normal text-gold/85 leading-none block">
                    {item.number}
                  </span>
                  <h3 className="font-serif text-[25px] font-semibold text-bordo leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[18px] text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Faixa fotográfica editorial com véu bordô (ref. vídeo 00:10 — declaração institucional OAB, sem depoimentos) */}
      <section
        aria-label="Presença no Espírito Santo e no Pará"
        className="relative w-full overflow-hidden border-y border-gold-imperial/30 bg-bordo-dark"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-[center_26%] opacity-25 scale-105"
          style={{ backgroundImage: "url('/assets/advogadas.webp')" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2c0b13]/85 via-[#380f19]/75 to-[#2c0b13]/90"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 sm:py-24 text-center">
          <Reveal>
            <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.28em] text-gold-champagne">
              Espírito Santo &amp; Pará
            </p>
            <p className="mt-5 font-serif text-[26px] sm:text-[34px] md:text-[38px] font-normal text-white leading-[1.32] max-w-[30ch] mx-auto">
              Atendimento próximo em Vitória e Goianésia do Pará — e também pelo
              WhatsApp para quem mora em outras cidades ou na zona rural.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 8. FAQ curto expansível com transição suave */}
      <FaqSection />
    </>
  );
}
