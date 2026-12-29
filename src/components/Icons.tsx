export function FgMonogram({
  className = "w-10 h-12",
  variant = "gold",
}: {
  className?: string;
  variant?: "gold" | "watermark";
}) {
  if (variant === "watermark") {
    return (
      <svg
        aria-hidden="true"
        className={`${className} shrink-0`}
        fill="currentColor"
        viewBox="0 0 100 124"
      >
        <rect height="19" width="100" x="0" y="0" />
        <polygon points="0,28 68,28 68,47 20,47 20,105 80,105 80,82 40,82 40,63 100,63 100,124 0,124" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={`${className} shrink-0`}
      viewBox="0 0 100 124"
    >
      <defs>
        <linearGradient id="fgGoldTop" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#B8933A" />
          <stop offset="50%" stopColor="#8F6D1E" />
          <stop offset="100%" stopColor="#C4A14A" />
        </linearGradient>
        <linearGradient id="fgGoldStem" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#C29E48" />
          <stop offset="55%" stopColor="#947222" />
          <stop offset="100%" stopColor="#775815" />
        </linearGradient>
        <linearGradient id="fgGoldLower" x1="0%" x2="100%" y1="100%" y2="0%">
          <stop offset="0%" stopColor="#A8842E" />
          <stop offset="48%" stopColor="#C9A852" />
          <stop offset="100%" stopColor="#82621A" />
        </linearGradient>
      </defs>
      {/* Barra superior do F */}
      <rect fill="url(#fgGoldTop)" height="19" width="100" x="0" y="0" />
      {/* Haste vertical e braço central do F com chanfro diagonal na base */}
      <polygon
        fill="url(#fgGoldStem)"
        points="0,28 68,28 68,47 20,47 20,104 0,124"
      />
      {/* Base e retorno geométrico do G com encontro em 45 graus */}
      <polygon
        fill="url(#fgGoldLower)"
        points="0,124 20,104 80,104 80,82 40,82 40,63 100,63 100,124"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`${className} fill-current shrink-0`} viewBox="0 0 24 24">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`${className} fill-current shrink-0`} viewBox="0 0 24 24">
      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`${className} fill-current shrink-0`} viewBox="0 0 24 24">
      <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5A3.75 3.75 0 0020 16.25v-8.5A3.75 3.75 0 0016.25 4h-8.5zm4.25 3a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.25-2.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`${className} shrink-0`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M15 8.5h-1.25a2 2 0 0 0-2 2v10.5" />
      <path d="M9.5 14h5" />
    </svg>
  );
}

export function FlagES({ className = "w-8 h-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`${className} rounded-sm ring-1 ring-black/15 shrink-0`}
      viewBox="0 0 60 40"
    >
      <rect fill="#009EDA" height="13.3" width="60" />
      <rect fill="#FFFFFF" height="13.3" width="60" y="13.3" />
      <rect fill="#F47BA1" height="13.4" width="60" y="26.6" />
      <rect fill="#009EDA" height="3" opacity="0.65" rx="1" width="12" x="24" y="18" />
    </svg>
  );
}

export function CircularSeal({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`${className} spin-slow select-none`}
      viewBox="0 0 140 140"
    >
      <defs>
        <path
          d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
          id="fgSealCircle"
        />
      </defs>
      <text
        fill="currentColor"
        fontSize="9.2"
        fontWeight="600"
        letterSpacing="2.35"
      >
        <textPath href="#fgSealCircle" startOffset="2%">
          FERREGUETE &amp; GREGÓRIO • DESDE 2018 •
        </textPath>
      </text>
    </svg>
  );
}

export function FlagPA({ className = "w-8 h-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`${className} rounded-sm ring-1 ring-black/15 shrink-0`}
      viewBox="0 0 60 40"
    >
      <rect fill="#E81C27" height="40" width="60" />
      <polygon fill="#FFFFFF" points="0,40 0,22 60,0 60,18" />
      <polygon
        fill="#0038A8"
        points="30,14 32,18 36,18 33,21 34.5,25 30,22.5 25.5,25 27,21 24,18 28,18"
      />
    </svg>
  );
}
