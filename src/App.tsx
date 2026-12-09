/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { DictionaryExplorer } from './components/DictionaryExplorer';
import { HumorSection } from './components/HumorSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OfficialCover } from './components/OfficialCover';
import { PWAInstallButton } from './components/PWAInstallButton';
import { WordDetailModal } from './components/WordDetailModal';
import { INITIAL_CHILEAN_WORDS } from './data/chileanWords';
import { DictionaryEntry, EntryCategory, RegionTag } from './types/dictionary';

function normalizeLookup(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'todas' | EntryCategory>('todas');
  const [selectedRegion, setSelectedRegion] = useState<'todas' | RegionTag>('todas');
  const [activeEntry, setActiveEntry] = useState<DictionaryEntry | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const focusDictionarySearch = () => {
    const section = document.getElementById('diccionario');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 300);
  };

  const handleSelectRelated = (relatedTerm: string) => {
    const normalizedTarget = normalizeLookup(relatedTerm);
    const match = INITIAL_CHILEAN_WORDS.find((entry) => {
      if (normalizeLookup(entry.term) === normalizedTarget) return true;
      return (entry.variants ?? []).some((v) => normalizeLookup(v) === normalizedTarget);
    });

    if (match) {
      setActiveEntry(match);
      return;
    }

    setActiveEntry(null);
    setSelectedCategory('todas');
    setSelectedRegion('todas');
    setSearchQuery(relatedTerm);
    focusDictionarySearch();
  };

  return (
    <div className="min-h-screen bg-[#F4F3EF] text-[#14161B]">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-200/90 bg-[#F4F3EF]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          <a
            href="#portada"
            className="font-display text-sm font-extrabold tracking-tight text-[#14161B] whitespace-nowrap shrink-0 sm:text-base"
          >
            EN CHILENO Y QUÉ WA?
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-700"
          >
            <a
              href="#portada"
              className="hover:text-[#14161B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Portada
            </a>
            <a
              href="#diccionario"
              className="hover:text-[#14161B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Diccionario
            </a>
            <a
              href="#que-es-esto"
              className="hover:text-[#14161B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              ¿Y esta cuestión qué es?
            </a>
          </nav>

          <PWAInstallButton onFallbackAction={focusDictionarySearch} />
        </div>
      </header>

      <main>
        <OfficialCover
          onEnterDictionary={focusDictionarySearch}
          totalEntries={INITIAL_CHILEAN_WORDS.length}
        />

        <DictionaryExplorer
          entries={INITIAL_CHILEAN_WORDS}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
          onSelectEntry={setActiveEntry}
          searchInputRef={searchInputRef}
        />

        <HumorSection />
      </main>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-8 text-xs text-neutral-600 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-display font-bold text-[#14161B]">
              EN CHILENO Y QUÉ WA?
            </span>{' '}
            <span aria-hidden="true">·</span>{' '}
            <span>Diccionario de palabras, modismos y frases chilenas.</span>
          </div>
          <div className="font-medium text-neutral-700">
            Proyecto de Batpichon · Etapa 1 (Base pública y PWA)
          </div>
        </div>
      </footer>

      <WordDetailModal
        entry={activeEntry}
        onClose={() => setActiveEntry(null)}
        onSelectRelated={handleSelectRelated}
      />

      <OfflineIndicator />
    </div>
  );
}
