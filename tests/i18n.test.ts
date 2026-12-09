import { describe, expect, it } from 'vitest';
import { LANGS, STRINGS, setLocale, t, tl } from '../src/i18n';

const holes = (s: string): string[] => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1] ?? '').sort();

describe('i18n', () => {
  it('every row has the app’s 14 languages, non-empty, with the English placeholders', () => {
    expect(LANGS).toHaveLength(14);
    for (const [key, row] of Object.entries(STRINGS)) {
      expect(row, key).toHaveLength(LANGS.length);
      for (const cell of row) {
        expect(cell.trim(), key).not.toBe('');
        expect(holes(cell), key).toEqual(holes(row[0] ?? ''));
      }
    }
  });

  it('picks the language from a locale tag and falls back to English', () => {
    setLocale('tr-TR');
    expect(t('score', { n: 7 })).toBe('Puan 7');
    expect(tl('Margherita')).toBe('Margarita Pizza');
    setLocale('xx');
    expect(t('score', { n: 7 })).toBe('Score 7');
    expect(tl('Unknown dish')).toBe('Unknown dish');
  });
});
