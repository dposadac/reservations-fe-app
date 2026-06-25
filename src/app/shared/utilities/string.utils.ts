/**
 * Utilidades transversales de manejo de cadenas.
 * Funciones puras, fácilmente testeables y sin dependencias de Angular.
 */

/** Capitaliza la primera letra de un texto. */
export function capitalize(value: string): string {
  if (!value) {
    return '';
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Trunca un texto agregando puntos suspensivos si supera el largo indicado. */
export function truncate(value: string, maxLength: number): string {
  if (maxLength <= 0 || value.length <= maxLength) {
    return value;
  }
  return `${value.slice(0, maxLength).trimEnd()}…`;
}

/** Indica si una cadena es nula, vacía o solo espacios. */
export function isBlank(value: string | null | undefined): boolean {
  return value === null || value === undefined || value.trim().length === 0;
}
