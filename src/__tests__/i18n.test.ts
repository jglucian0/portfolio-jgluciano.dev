import { negotiateLocale, localePath, languageAlternates } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

describe('negotiateLocale', () => {
  it.each([
    ['pt-BR,pt;q=0.9,en;q=0.8', 'pt'],
    ['en-US,en;q=0.9', 'en'],
    ['es-AR,es;q=0.9', 'es'],
    ['fr-FR,fr;q=0.9,es;q=0.5', 'es'],
    ['en;q=0.5,es;q=0.9', 'es'],
    ['fr-FR,de;q=0.9', 'pt'],
    ['*', 'pt'],
    ['', 'pt'],
    [null, 'pt'],
  ])('%s -> %s', (header, expected) => {
    expect(negotiateLocale(header as string | null)).toBe(expected);
  });
});

describe('helpers', () => {
  it('builds locale paths', () => {
    expect(localePath('en')).toBe('/en');
    expect(localePath('es', '/projects')).toBe('/es/projects');
  });

  it('builds hreflang alternates with x-default', () => {
    expect(languageAlternates('/projects')).toEqual({
      'pt-BR': '/pt/projects',
      en: '/en/projects',
      es: '/es/projects',
      'x-default': '/pt/projects',
    });
  });

  it('has the same structure in every dictionary', () => {
    const shape = (v: unknown): unknown =>
      Array.isArray(v) ? v.length : typeof v === 'object' && v ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : 'string';
    expect(shape(getDictionary('en'))).toEqual(shape(getDictionary('pt')));
    expect(shape(getDictionary('es'))).toEqual(shape(getDictionary('pt')));
  });
});
