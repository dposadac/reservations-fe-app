import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule } from '@angular/forms';

import { PageHeader } from '../../../../shared/components';
import { TodoForm } from '../../components';
import { TodoService } from '../../services';
import { CreateTodo, Todo } from '../../models';

/**
 * Página de listado de TODOs.
 *
 * Componente contenedor ("inteligente"): orquesta el `TodoService`, mantiene el
 * estado de la vista con signals y compone los componentes compartidos/feature.
 */
@Component({
  selector: 'app-todo-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, TableModule, ButtonModule, CheckboxModule, PageHeader, TodoForm],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList implements OnInit {
  private readonly todoService = inject(TodoService);

  readonly todos = signal<Todo[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.loading.set(true);
    this.error.set(null);
    this.todoService.list().subscribe({
      next: (todos) => {
        // Limita a 10 para que el ejemplo sea legible con el API simulado.
        this.todos.set(todos.slice(0, 10));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los TODOs.');
        this.loading.set(false);
      },
    });
  }

  addTodo(payload: CreateTodo): void {
    this.todoService.create(payload).subscribe({
      next: (created) => this.todos.update((list) => [created, ...list]),
      error: () => this.error.set('No se pudo crear el TODO.'),
    });
  }

  toggleCompleted(todo: Todo): void {
    this.todoService.update(todo.id, { completed: !todo.completed }).subscribe({
      next: (updated) =>
        this.todos.update((list) =>
          list.map((t) => (t.id === todo.id ? { ...t, completed: updated.completed } : t)),
        ),
      error: () => this.error.set('No se pudo actualizar el TODO.'),
    });
  }

  removeTodo(todo: Todo): void {
    this.todoService.remove(todo.id).subscribe({
      next: () => this.todos.update((list) => list.filter((t) => t.id !== todo.id)),
      error: () => this.error.set('No se pudo eliminar el TODO.'),
    });
  }
}
