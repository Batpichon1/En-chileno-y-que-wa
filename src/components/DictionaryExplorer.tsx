import React, { useMemo } from 'react';
import { ArrowRight, Search, Shuffle, X } from 'lucide-react';
import { DictionaryEntry, EntryCategory, RegionTag } from '../types/dictionary';

interface DictionaryExplorerProps {
  entries: DictionaryEntry[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: 'todas' | EntryCategory;
  onCategoryChange: (category: 'todas' | EntryCategory) => void;
  selectedRegion: 'todas' | RegionTag;
  onRegionChange: (region: 'todas' | RegionTag) => void;
  onSelectEntry: (entry: DictionaryEntry) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

const CATEGORY_OPTIONS: Array<{ value: 'todas' | EntryCategory; label: string }> = [
  { value: 'todas', label: 'Todas' },
  { value: 'palabra', label: 'Palabras' },
  { value: 'modismo', label: 'Modismos' },
  { value: 'frase', label: 'Frases' },
];

const REGION_OPTIONS: Array<{ value: 'todas' | RegionTag; label: string }> = [
  { value: 'todas', label: 'Todo Chile' },
  { value: 'Transversal', label: 'Transversal' },
  { value: 'Norte', label: 'Norte' },
  { value: 'Centro', label: 'Centro' },
  { value: 'Sur', label: 'Sur' },
];

const CATEGORY_LABEL: Record<EntryCategory, string> = {
  palabra: 'Palabra',
  modismo: 'Modismo',
  frase: 'Frase',
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const DictionaryExplorer: React.FC<DictionaryExplorerProps> = ({
  entries,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedRegion,
  onRegionChange,
  onSelectEntry,
  searchInputRef,
}) => {
  const filteredEntries = useMemo(() => {
    const q = normalizeText(searchQuery.trim());

    return entries.filter((entry) => {
      if (selectedCategory !== 'todas' && entry.category !== selectedCategory) {
        return false;
      }
      if (selectedRegion !== 'todas' && entry.region !== selectedRegion) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        entry.term,
        ...(entry.variants ?? []),
        ...entry.definitions,
        ...entry.examples,
        ...entry.synonymsAndRelated,
        entry.regionNote ?? '',
      ]
        .map(normalizeText)
        .join(' ');

      return haystack.includes(q);
    });
  }, [entries, searchQuery, selectedCategory, selectedRegion]);

  const handleRandomWord = () => {
    const pool = filteredEntries.length > 0 ? filteredEntries : entries;
    if (pool.length === 0) return;
    const randomIndex = Math.floor(Math.random() * pool.length);
    onSelectEntry(pool[randomIndex]);
  };

  const resetFilters = () => {
    onSearchChange('');
    onCategoryChange('todas');
    onRegionChange('todas');
  };

  return (
    <section
      id="diccionario"
      aria-labelledby="dictionary-heading"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="dictionary-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#14161B] sm:text-3xl"
          >
            Diccionario público
          </h2>
          <p className="mt-1 text-sm text-neutral-600 sm:text-base">
            Busca por palabra, modismo, significado o ejemplo cotidiano.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRandomWord}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-[#14161B] transition-colors hover:border-[#14161B] hover:bg-neutral-50 whitespace-nowrap shrink-0 cursor-pointer sm:self-auto"
        >
          <Shuffle className="h-4 w-4 text-[#D52B1E]" aria-hidden="true" />
          <span>Tirar una al azar</span>
        </button>
      </div>

      {/* Search & Interactive Filters */}
      <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs sm:p-6">
        <div className="relative">
          <label htmlFor="dictionary-search" className="sr-only">
            Buscar palabra o modismo chileno
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            id="dictionary-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Ej: cachai, luca, al tiro, palta, quedar la escoba..."
            className="min-h-[48px] w-full rounded-xl border border-neutral-300 bg-[#F4F3EF]/60 py-3 pl-12 pr-12 text-base text-[#14161B] placeholder:text-neutral-500 focus:border-[#0039A6] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2 top-1/2 inline-flex min-h-[40px] min-w-[40px] -translate-y-1/2 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-200/70 hover:text-neutral-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category & Region interactive segmented controls */}
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filtrar por tipo de expresión"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F4F3EF] p-1"
          >
            {CATEGORY_OPTIONS.map((opt) => {
              const active = selectedCategory === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onCategoryChange(opt.value)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14161B] text-white shadow-xs'
                      : 'text-neutral-700 hover:bg-white/70 hover:text-[#14161B]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filtrar por región"
            className="flex flex-wrap items-center gap-1.5"
          >
            {REGION_OPTIONS.map((opt) => {
              const active = selectedRegion === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onRegionChange(opt.value)}
                  className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#0039A6] bg-[#0039A6] text-white'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:text-[#14161B]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-500">
          <span>
            Mostrando{' '}
            <strong className="font-semibold text-[#14161B] tabular-nums">
              {filteredEntries.length}
            </strong>{' '}
            de{' '}
            <span className="tabular-nums">{entries.length}</span> expresiones
          </span>

          {(searchQuery || selectedCategory !== 'todas' || selectedRegion !== 'todas') && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-[#0039A6] hover:underline cursor-pointer"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredEntries.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-neutral-200 bg-white px-6 py-12 text-center">
          <h3 className="font-display text-xl font-bold text-[#14161B]">
            No pillamos esa expresión en este lote inicial
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-600">
            Prueba buscando otra palabra, cambiando la región o limpiando los filtros actuales. En la siguiente etapa podrás proponer nuevas palabras para que entren al diccionario.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#14161B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
          >
            Ver todas las palabras
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredEntries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => onSelectEntry(entry)}
              className="group flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 text-left transition-all duration-150 hover:border-neutral-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0039A6] cursor-pointer"
            >
              <div>
                {/* Clean unboxed metadata (Zero-Pill discipline) */}
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <span>{CATEGORY_LABEL[entry.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.usageRegister}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#14161B] group-hover:text-[#0039A6] transition-colors">
                  {entry.term}
                </h3>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-neutral-700">
                  {entry.definitions[0]}
                </p>

                {entry.examples[0] && (
                  <p className="mt-3 line-clamp-2 text-xs italic leading-relaxed text-neutral-500">
                    {entry.examples[0]}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-3.5 text-xs font-semibold text-[#15803D]">
                <span>Ver definición y ejemplos</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
