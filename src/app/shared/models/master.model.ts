/**
 * Modelos de los datos maestros (combos) expuestos por el back en
 * `GET /api/Master`. Se cargan una sola vez al iniciar la app y se almacenan en
 * signals para alimentar los dropdowns de forma transversal.
 */

/** Opción genérica para selects/dropdowns (`label` visible, `value` enviado). */
export interface SelectOption<T = string> {
  label: string;
  value: T;
}

/** Ítem maestro básico de catálogo (id/nombre). */
export interface MasterItem {
  id: string;
  name: string;
}

/** Sede/venue con su capacidad y ciudad. */
export interface Venue extends MasterItem {
  capacity: number;
  city: string;
}

/** Respuesta cruda del maestro (`GET /api/Master`). */
export interface MasterData {
  tipoEventos: MasterItem[];
  eventosEstados: MasterItem[];
  reservasestados: MasterItem[];
  venues: Venue[];
}
