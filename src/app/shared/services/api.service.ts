import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { QueryParams } from '../models';

/**
 * Servicio transversal de acceso HTTP.
 *
 * Centraliza las operaciones genéricas del CRUD contra el API (back) definido
 * en `environment.apiUrl`. Las features no usan `HttpClient` directamente, sino
 * que consumen este servicio para garantizar un único punto de configuración.
 *
 * @example
 * const todos$ = this.api.getAll<Todo>('todos');
 * const todo$  = this.api.getById<Todo>('todos', 1);
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  /** Construye la URL absoluta a partir del recurso y un id opcional. */
  private buildUrl(resource: string, id?: string | number): string {
    const base = `${this.baseUrl}/${resource}`;
    return id !== undefined && id !== null ? `${base}/${id}` : base;
  }

  /** Convierte un objeto plano en `HttpParams`, ignorando valores `undefined`. */
  private buildParams(params?: QueryParams): HttpParams {
    let httpParams = new HttpParams();
    if (!params) {
      return httpParams;
    }
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        httpParams = httpParams.set(key, String(value));
      }
    }
    return httpParams;
  }

  /** GET de un recurso simple (sin id), p. ej. un endpoint agregado/maestro. */
  get<T>(resource: string, params?: QueryParams): Observable<T> {
    return this.http.get<T>(this.buildUrl(resource), {
      params: this.buildParams(params),
    });
  }

  /** GET de una colección. */
  getAll<T>(resource: string, params?: QueryParams): Observable<T[]> {
    return this.http.get<T[]>(this.buildUrl(resource), {
      params: this.buildParams(params),
    });
  }

  /** GET de un recurso por id. */
  getById<T>(resource: string, id: string | number): Observable<T> {
    return this.http.get<T>(this.buildUrl(resource, id));
  }

  /** POST para crear un recurso. */
  create<T, B = Partial<T>>(resource: string, body: B): Observable<T> {
    return this.http.post<T>(this.buildUrl(resource), body);
  }

  /** PUT para reemplazar un recurso completo. */
  update<T, B = Partial<T>>(resource: string, id: string | number, body: B): Observable<T> {
    return this.http.put<T>(this.buildUrl(resource, id), body);
  }

  /** PATCH para actualización parcial. */
  patch<T, B = Partial<T>>(resource: string, id: string | number, body: B): Observable<T> {
    return this.http.patch<T>(this.buildUrl(resource, id), body);
  }

  /** DELETE de un recurso por id. */
  delete<T = void>(resource: string, id: string | number): Observable<T> {
    return this.http.delete<T>(this.buildUrl(resource, id));
  }
}
