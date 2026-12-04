declare module 'arabic-reshaper' {
  export function convertArabic(text: string): string;
  export function convertArabicBack(text: string): string;
}

declare module 'bidi-js' {
  interface BidiInstance {
    getEmbeddingLevels(str: string, dir?: 'ltr' | 'rtl' | 'auto'): {
      paragraphs: Array<{ start: number; end: number; level: number }>;
      levels: Uint8Array;
    };
    getMirroredCharactersMap(str: string, levels: unknown): Map<number, string>;
    getReorderedIndices(str: string, levels: unknown, start?: number, end?: number): number[];
    getReorderedString(str: string, levels: unknown, start?: number, end?: number): string;
    getReorderSegments(str: string, levels: unknown): Array<[number, number]>;
  }
  export default function bidiFactory(): BidiInstance;
}
