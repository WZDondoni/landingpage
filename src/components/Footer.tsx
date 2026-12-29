import { PARTNERS, SITE, UNITS } from "@/data/site";
import { FacebookIcon, InstagramIcon } from "./Icons";

const FOOTER_LINKS = [
  { label: "Simulador de Direitos", href: "/#simulador" },
  { label: "Sobre as Sócias", href: "/#sobre" },
  { label: "Áreas de Atuação", href: "/#servicos" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Dúvidas frequentes", href: "/#duvidas" },
] as const;

export function Footer() {
  return (
    <footer
      className="w-full bg-bordo-dark text-paper border-t border-gold-imperial/30"
      id="contato"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12 sm:pt-20 space-y-12">
        {/* Grade arquitetônica em 3 colunas (ref. vídeo Sophie 00:12–00:14) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Esquerda: Navegação limpa */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.26em] text-gold-champagne/80 mb-4">
              Navegação
            </p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    className="text-[16px] text-white/85 hover:text-gold-champagne transition-colors duration-200"
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Centro: Assinatura monumental da marca + Instagram */}
          <div className="md:col-span-5 text-left md:text-center space-y-4">
            <div>
              <p className="font-monogram text-[24px] sm:text-[28px] uppercase tracking-[0.08em] text-white leading-tight">
                Ferreguete{" "}
                <span className="font-serif italic lowercase text-gold-champagne tracking-normal">
                  &amp;
                </span>{" "}
                Gregório
              </p>
              <div className="mt-2 flex items-center md:justify-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-8 h-px bg-gold-imperial/60"
                />
                <span className="text-[12px] uppercase tracking-[0.38em] pl-[0.38em] text-gold-champagne/90">
                  Advocacia
                </span>
                <span
                  aria-hidden="true"
                  className="w-8 h-px bg-gold-imperial/60"
                />
              </div>
            </div>

            <div className="space-y-2.5 text-[15px] text-white/85 leading-relaxed">
              {PARTNERS.map((partner) => (
                <div key={partner.id}>
                  <p className="font-medium text-white">
                    {partner.name}{" "}
                    <span className="text-gold-champagne/90 font-normal">
                      · {partner.oab}
                    </span>
                  </p>
                  <a
                    className="text-[14px] text-white/70 hover:text-gold-champagne transition-colors"
                    href={`mailto:${partner.email}`}
                  >
                    {partner.email}
                  </a>
                </div>
              ))}
            </div>

            <p className="text-[15px] font-medium text-gold-champagne">
              {SITE.whatsappNotice}
            </p>

            <div className="pt-1 flex flex-col items-start md:items-center gap-2.5">
              <a
                aria-label={`Instagram ${SITE.instagramHandle}`}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gold-imperial/35 text-gold-champagne hover:bg-gold-imperial/15 hover:text-white transition-colors duration-200 text-[15px] font-medium"
                href={SITE.instagramUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{SITE.instagramHandle}</span>
              </a>
              <a
                aria-label={`Facebook ${SITE.facebookHandle}`}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gold-imperial/35 text-gold-champagne hover:bg-gold-imperial/15 hover:text-white transition-colors duration-200 text-[15px] font-medium"
                href={SITE.facebookUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>{SITE.facebookHandle}</span>
              </a>
            </div>
          </div>

          {/* Direita: Unidades ES e PA */}
          <div className="md:col-span-4 space-y-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.26em] text-gold-champagne/80">
              Unidades
            </p>
            <div className="space-y-5">
              <div className="space-y-1">
                <p className="text-[17px] font-semibold text-gold-champagne">
                  {UNITS.ES.name}
                </p>
                <p className="text-[15px] text-white/80 leading-relaxed">
                  {UNITS.ES.address}
                </p>
                <p className="text-[17px] font-semibold text-white pt-0.5">
                  {UNITS.ES.phoneDisplay}
                </p>
              </div>
              <div className="pt-4 border-t border-gold-imperial/20 space-y-1">
                <p className="text-[17px] font-semibold text-gold-champagne">
                  {UNITS.PA.name}
                </p>
                <p className="text-[15px] text-white/80 leading-relaxed">
                  {UNITS.PA.address}
                </p>
                <p className="text-[17px] font-semibold text-white pt-0.5">
                  {UNITS.PA.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Rodapé inferior de conformidade OAB */}
        <div className="pt-7 border-t border-gold-imperial/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[14px] sm:text-[15px] text-white/75">
          <p>
            © 2026 {SITE.fullName} · CNPJ {SITE.cnpj}
          </p>
          <p>{SITE.oabNotice}</p>
        </div>
      </div>
    </footer>
  );
}
