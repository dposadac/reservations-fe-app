/**
 * Tipos de evento soportados por el back. El valor numérico coincide con el
 * enum `EventType` del API y es lo que se envía en el payload (`type`) al crear
 * un evento. La etiqueta visible proviene del catálogo maestro (`tipoEventos`),
 * pero el valor enviado se resuelve por nombre contra este enum.
 */
export enum EventType {
  Conferencia = 1,
  Taller = 2,
  Concierto = 3,
}

/** Mapa nombre (normalizado) → valor del enum `EventType`. */
const EVENT_TYPE_BY_NAME: Record<string, EventType> = {
  conferencia: EventType.Conferencia,
  taller: EventType.Taller,
  concierto: EventType.Concierto,
};

/**
 * Resuelve el valor del enum `EventType` a partir del nombre del tipo de evento
 * del catálogo maestro. La comparación es insensible a mayúsculas y acentos.
 * Devuelve `undefined` si el nombre no corresponde a ningún tipo conocido.
 */
export function eventTypeFromName(name: string): EventType | undefined {
  return EVENT_TYPE_BY_NAME[normalize(name)];
}

/** Rango Unicode de marcas diacríticas combinables (acentos). */
const DIACRITICS = /[̀-ͯ]/g;

/** Normaliza un nombre quitando acentos, espacios extremos y mayúsculas. */
function normalize(value: string): string {
  return value.normalize('NFD').replace(DIACRITICS, '').trim().toLowerCase();
}
