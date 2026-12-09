import React, { useState } from 'react';

interface OfficialCoverProps {
  onEnterDictionary: () => void;
  totalEntries: number;
}

const OFFICIAL_COVER_SRC =
  '/assets/aistudio/file_000000003644820ebcd39e6e7372ea69_dfc99801.png';

export const OfficialCover: React.FC<OfficialCoverProps> = ({
  onEnterDictionary,
  totalEntries,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="portada"
      aria-labelledby="official-title"
      className="flex min-h-[calc(100dvh-3.5rem)] w-full items-center justify-center bg-[#0B0D11] px-3 py-4 sm:px-6 sm:py-6"
    >
      <h1 id="official-title" className="sr-only">
        EN CHILENO Y QUÉ WA? — Diccionario de palabras, modismos y frases chilenas. ({totalEntries} expresiones)
      </h1>

      {!imageFailed ? (
        <div className="relative inline-block max-w-full">
          <img
            src={OFFICIAL_COVER_SRC}
            alt="EN CHILENO Y QUÉ WA? Diccionario de palabras, modismos y frases chilenas. Botón DENTRE PO, GANCHO. by Batpichon"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="block h-auto w-auto max-h-[calc(100dvh-5.5rem)] max-w-full rounded-2xl object-contain shadow-2xl select-none"
          />

          {/* Interactive hotspot aligned exactly over the green "DENTRE PO, GANCHO" button */}
          <button
            type="button"
            onClick={onEnterDictionary}
            aria-label="DENTRE PO, GANCHO — Entrar al diccionario"
            title="DENTRE PO, GANCHO"
            className="absolute left-[9.5%] top-[74.5%] h-[14%] w-[81%] rounded-full bg-transparent transition-all duration-150 hover:bg-white/10 hover:ring-2 hover:ring-white/75 active:scale-[0.985] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
          />
        </div>
      ) : (
        <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-neutral-800 bg-[#111318] p-8 text-center text-white shadow-2xl">
          <p className="font-display text-3xl font-extrabold tracking-tight">
            EN CHILENO Y QUÉ WA?
          </p>
          <p className="mt-3 text-base text-neutral-200">
            Diccionario de palabras, modismos y frases chilenas.
          </p>
          <button
            type="button"
            onClick={onEnterDictionary}
            className="mt-8 min-h-[52px] rounded-full bg-[#15803D] px-8 py-3 font-display text-base font-bold text-white hover:bg-[#166534] cursor-pointer"
          >
            DENTRE PO, GANCHO
          </button>
          <span className="mt-6 self-end -rotate-6 text-sm font-bold text-white/90">
            by Batpichon
          </span>
        </div>
      )}
    </section>
  );
};
