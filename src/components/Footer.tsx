import { SITE, UNITS } from "@/data/site";

export function Footer() {
  return (
    <footer
      className="w-full bg-blush border-t border-rule"
      id="contato"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-2">
            <p className="font-serif text-[24px] font-semibold text-bordo">
              {SITE.fullName}
            </p>
            <p className="text-[16px] text-ink-muted">
              {SITE.lawyers} — {SITE.oabLabel}
            </p>
            <p className="text-[17px] font-semibold text-bordo pt-1">
              {SITE.whatsappNotice}
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <p className="text-[17px] font-semibold text-bordo">
                {UNITS.ES.name}
              </p>
              <p className="text-[16px] text-ink-muted">{UNITS.ES.address}</p>
              <p className="text-[18px] font-semibold text-ink pt-1">
                {UNITS.ES.phoneDisplay}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[17px] font-semibold text-bordo">
                {UNITS.PA.name}
              </p>
              <p className="text-[16px] text-ink-muted">{UNITS.PA.address}</p>
              <p className="text-[18px] font-semibold text-ink pt-1">
                {UNITS.PA.phoneDisplay}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-rule flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[15px] text-ink-muted">
          <p>
            © 2026 {SITE.fullName} —{" "}
            <a
              className="text-bordo font-semibold underline underline-offset-4 hover:text-gold transition-colors duration-150"
              href={SITE.instagramUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {SITE.instagramHandle}
            </a>
          </p>
          <p>{SITE.oabNotice}</p>
        </div>
      </div>
    </footer>
  );
}
