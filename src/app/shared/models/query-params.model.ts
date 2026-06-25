/**
 * Parámetros de consulta opcionales para las peticiones de listado.
 * Se serializan como `HttpParams` en el `ApiService`.
 */
export interface QueryParams {
  [key: string]: string | number | boolean | undefined;
}
