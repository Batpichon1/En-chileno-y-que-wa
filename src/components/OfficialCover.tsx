import React, { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';

interface OfficialCoverProps {
  onEnterDictionary: () => void;
  totalEntries: number;
}

export const OfficialCover: React.FC<OfficialCoverProps> = ({
  onEnterDictionary,
  totalEntries,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="portada"
      aria-labelledby="official-title"
      className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-14"
    >
      <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-[#111318] shadow-xl">
        {/* Subtle CSS Chilean-flag fallback texture underneath */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,57,166,0.55) 0%, rgba(0,57,166,0.4) 48%, rgba(213,43,30,0.55) 52%, rgba(213,43,30,0.45) 100%)',
          }}
        />

        {/* Urban Chilean flag backdrop at medium transparency */}
        {!imageFailed && (
          <img
            src="/src/assets/images/chile_urban_flag_backdrop_1796793777395.jpg"
            alt="Textura urbana con la bandera chilena de fondo"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-50 mix-blend-lighten"
          />
        )}

        {/* Measured contrast scrim and urban halftone grain */}
        <div
          aria-hidden="true"
          className="urban-grain-dark absolute inset-0 bg-gradient-to-t from-[#111318]/92 via-[#111318]/65 to-[#111318]/70"
        />

        {/* Subtle Chilean tricolor hairline rule along top edge */}
        <div aria-hidden="true" className="relative z-10 flex h-1 w-full">
          <span className="w-1/3 bg-[#0039A6]" />
          <span className="w-1/3 bg-[#F4F3EF]" />
          <span className="w-1/3 bg-[#D52B1E]" />
        </div>

        {/* Cover content */}
        <div className="relative z-10 flex min-h-[430px] flex-col justify-between px-6 py-10 sm:min-h-[490px] sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-neutral-300 sm:text-sm">
              Chile · Diccionario vivo · <span className="tabular-nums">{totalEntries}</span> expresiones iniciales
            </p>

            <h1
              id="official-title"
              className="mt-4 font-display text-[clamp(2.35rem,6vw,4.5rem)] font-extrabold leading-[1.03] tracking-tight text-white [text-wrap:balance]"
            >
              EN CHILENO Y QUÉ WA?
            </h1>

            <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-neutral-100 sm:text-xl">
              Diccionario de palabras, modismos y frases chilenas.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-8 sm:mt-14 sm:flex-row sm:items-end">
            <button
              type="button"
              onClick={onEnterDictionary}
              className="inline-flex min-h-[52px] items-center gap-3 rounded-xl bg-[#15803D] px-7 py-3.5 font-display text-base font-bold tracking-wide text-white shadow-lg shadow-black/30 transition-all duration-150 hover:bg-[#166534] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              <span>DENTRE PO, GANCHO</span>
              <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Diagonal signature in bottom-right corner */}
            <div className="self-end pb-1 pr-1 sm:pb-0 sm:pr-2">
              <span className="inline-block -rotate-6 border border-white/30 bg-[#111318]/80 px-3.5 py-1.5 font-display text-sm font-bold tracking-wide text-white shadow-sm backdrop-blur-xs sm:text-base">
                by Batpichon
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
