import React, { useEffect } from 'react';
import { MapPin, X } from 'lucide-react';
import { DictionaryEntry } from '../types/dictionary';

interface WordDetailModalProps {
  entry: DictionaryEntry | null;
  onClose: () => void;
  onSelectRelated: (term: string) => void;
}

const CATEGORY_LABEL: Record<DictionaryEntry['category'], string> = {
  palabra: 'Palabra',
  modismo: 'Modismo',
  frase: 'Frase',
};

export const WordDetailModal: React.FC<WordDetailModalProps> = ({
  entry,
  onClose,
  onSelectRelated,
}) => {
  useEffect(() => {
    if (!entry) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [entry, onClose]);

  if (!entry) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-word-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-neutral-200 bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top subtle Chilean accent line */}
        <div aria-hidden="true" className="flex h-1 w-full">
          <span className="w-1/3 bg-[#0039A6]" />
          <span className="w-1/3 bg-[#E5E3DC]" />
          <span className="w-1/3 bg-[#D52B1E]" />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                <span>{CATEGORY_LABEL[entry.category]}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.region}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.usageRegister}</span>
              </div>
              <h2
                id="modal-word-title"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14161B] sm:text-4xl"
              >
                {entry.term}
              </h2>
              <p className="mt-1 text-sm text-neutral-600">{entry.grammar}</p>
              {entry.variants && entry.variants.length > 0 && (
                <p className="mt-2 text-xs text-neutral-500">
                  También escrito o dicho como:{' '}
                  <span className="font-medium text-neutral-800">
                    {entry.variants.join(', ')}
                  </span>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <hr className="my-6 border-neutral-200" />

          {/* Definitions */}
          <div>
            <h3 className="text-sm font-semibold text-[#14161B]">
              Significado
            </h3>
            <ol className="mt-3 space-y-3">
              {entry.definitions.map((definition, index) => (
                <li
                  key={index}
                  className="flex items-baseline gap-3 text-base leading-relaxed text-neutral-800"
                >
                  <span className="font-mono text-xs font-medium text-neutral-400 tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span>{definition}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Examples */}
          <div className="mt-7">
            <h3 className="text-sm font-semibold text-[#14161B]">
              Ejemplos de uso
            </h3>
            <ul className="mt-3 space-y-2.5">
              {entry.examples.map((example, index) => (
                <li
                  key={index}
                  className="rounded-xl border border-neutral-200 bg-[#F4F3EF]/70 px-4 py-3 text-sm leading-relaxed text-neutral-800"
                >
                  {example}
                </li>
              ))}
            </ul>
          </div>

          {/* Regional info when available */}
          {entry.regionNote && (
            <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
                <MapPin className="h-3.5 w-3.5 text-[#0039A6]" aria-hidden="true" />
                <span>Contexto regional ({entry.region})</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
                {entry.regionNote}
              </p>
            </div>
          )}

          {/* Synonyms and related expressions */}
          {entry.synonymsAndRelated.length > 0 && (
            <div className="mt-7">
              <h3 className="text-sm font-semibold text-[#14161B]">
                Sinónimos y expresiones relacionadas
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {entry.synonymsAndRelated.map((related) => (
                  <button
                    key={related}
                    type="button"
                    onClick={() => onSelectRelated(related)}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-neutral-300 bg-white px-3.5 py-1.5 text-sm font-medium text-neutral-800 transition-colors hover:border-[#14161B] hover:bg-neutral-100 whitespace-nowrap cursor-pointer"
                  >
                    {related}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-end border-t border-neutral-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-lg bg-[#14161B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 cursor-pointer"
            >
              Volver al diccionario
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
