export type EntryCategory = 'palabra' | 'modismo' | 'frase';

export type RegionTag = 'Transversal' | 'Norte' | 'Centro' | 'Sur';

export type UsageRegister =
  | 'Coloquial'
  | 'Muy coloquial'
  | 'Estándar chileno'
  | 'Urbano';

export interface DictionaryEntry {
  id: string;
  term: string;
  variants?: string[];
  category: EntryCategory;
  grammar: string;
  region: RegionTag;
  regionNote?: string;
  definitions: string[];
  examples: string[];
  synonymsAndRelated: string[];
  usageRegister: UsageRegister;
}
