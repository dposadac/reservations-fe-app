import { capitalize, isBlank, truncate } from '../../src/app/shared/utilities';

describe('string.utils', () => {
  describe('capitalize', () => {
    it('pone en mayúscula la primera letra', () => {
      expect(capitalize('hola')).toBe('Hola');
    });

    it('devuelve cadena vacía cuando la entrada es vacía', () => {
      expect(capitalize('')).toBe('');
    });
  });

  describe('truncate', () => {
    it('no modifica textos más cortos que el límite', () => {
      expect(truncate('corto', 10)).toBe('corto');
    });

    it('trunca y agrega elipsis cuando supera el límite', () => {
      expect(truncate('texto muy largo', 5)).toBe('texto…');
    });
  });

  describe('isBlank', () => {
    it.each([null, undefined, '', '   '])('es true para %p', (value) => {
      expect(isBlank(value)).toBe(true);
    });

    it('es false para texto con contenido', () => {
      expect(isBlank('x')).toBe(false);
    });
  });
});
