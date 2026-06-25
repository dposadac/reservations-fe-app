import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { CreateTodo } from '../../models';
import { isBlank } from '../../../../shared/utilities';

/**
 * Formulario de creación de TODO.
 *
 * Componente "tonto": no conoce el servicio ni el API; emite el payload hacia
 * la page contenedora a través del output `submitTodo`.
 */
@Component({
  selector: 'app-todo-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ButtonModule, InputTextModule],
  template: `
    <form class="todo-form" (ngSubmit)="onSubmit()">
      <input
        pInputText
        type="text"
        name="title"
        placeholder="¿Qué hay que hacer?"
        [(ngModel)]="title"
        [disabled]="disabled()"
      />
      <p-button
        type="submit"
        label="Agregar"
        icon="pi pi-plus"
        [disabled]="disabled() || isInvalid()"
      />
    </form>
  `,
  styles: [
    `
      .todo-form {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
      }
      .todo-form input {
        flex: 1;
      }
    `,
  ],
})
export class TodoForm {
  /** Texto del nuevo TODO (modelo local del input). */
  readonly title = signal('');
  /** Deshabilita el formulario mientras hay una operación en curso. */
  readonly disabled = signal(false);

  /** Emite el payload listo para que la page invoque el servicio. */
  readonly submitTodo = output<CreateTodo>();

  isInvalid(): boolean {
    return isBlank(this.title());
  }

  onSubmit(): void {
    if (this.isInvalid()) {
      return;
    }
    this.submitTodo.emit({
      title: this.title().trim(),
      completed: false,
      userId: 1,
    });
    this.title.set('');
  }
}
