/**
 * Configuración de entorno por defecto (producción).
 *
 * El reemplazo por `environment.development.ts` se hace en build de desarrollo
 * mediante `fileReplacements` en `angular.json`.
 */
export const environment = {
  production: true,
  /**
   * URL base del API (back). Se inyecta de forma transversal en el
   * `ApiService` para construir las peticiones del CRUD.
   */
  apiUrl: 'https://jsonplaceholder.typicode.com',
};
