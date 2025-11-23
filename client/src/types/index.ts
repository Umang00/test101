export interface TranslationMatch {
  corporate: string;
  honest: string;
  category: string;
}

export interface DecodeResult {
  original: string;
  translated: string;
  matches: TranslationMatch[];
  bsScore: number;
}

export interface WallOfShameItem {
  id: number;
  corporate_bs: string;
  honest_translation: string;
  category: string;
  upvotes: number;
  downvotes: number;
  is_featured: boolean;
}

export interface WallOfShameResponse {
  translations: WallOfShameItem[];
  total: number;
}
