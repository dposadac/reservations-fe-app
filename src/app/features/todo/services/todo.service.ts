import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../../shared/services';
import { CreateTodo, Todo, UpdateTodo } from '../models';

/**
 * Servicio de la feature TODO.
 *
 * Encapsula el recurso `todos` delegando el transporte HTTP en el `ApiService`
 * transversal. Las pages/components consumen este servicio (no el `ApiService`
 * directamente) para mantener el dominio aislado.
 */
@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly api = inject(ApiService);
  private readonly resource = 'todos';

  list(): Observable<Todo[]> {
    return this.api.getAll<Todo>(this.resource);
  }

  getById(id: number): Observable<Todo> {
    return this.api.getById<Todo>(this.resource, id);
  }

  create(todo: CreateTodo): Observable<Todo> {
    return this.api.create<Todo, CreateTodo>(this.resource, todo);
  }

  update(id: number, changes: UpdateTodo): Observable<Todo> {
    return this.api.patch<Todo, UpdateTodo>(this.resource, id, changes);
  }

  remove(id: number): Observable<void> {
    return this.api.delete<void>(this.resource, id);
  }
}
