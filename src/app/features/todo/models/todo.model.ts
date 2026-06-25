/**
 * Modelo de dominio de un TODO.
 * Coincide con el contrato expuesto por el API simulado (`/todos`).
 */
export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

/** Payload para crear un TODO (el `id` lo asigna el back). */
export type CreateTodo = Omit<Todo, 'id'>;

/** Payload para actualizar parcialmente un TODO. */
export type UpdateTodo = Partial<CreateTodo>;
