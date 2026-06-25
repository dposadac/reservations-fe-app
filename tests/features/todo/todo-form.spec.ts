import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoForm } from '../../../src/app/features/todo/components';
import { CreateTodo } from '../../../src/app/features/todo/models';

describe('TodoForm', () => {
  let fixture: ComponentFixture<TodoForm>;
  let component: TodoForm;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoForm],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('se crea correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('isInvalid es true cuando el título está vacío', () => {
    component.title.set('   ');
    expect(component.isInvalid()).toBe(true);
  });

  it('no emite cuando el título es inválido', () => {
    const spy = vi.fn();
    component.submitTodo.subscribe(spy);

    component.title.set('');
    component.onSubmit();

    expect(spy).not.toHaveBeenCalled();
  });

  it('emite el payload y limpia el input al enviar', () => {
    let emitted: CreateTodo | undefined;
    component.submitTodo.subscribe((p) => (emitted = p));

    component.title.set('  Comprar pan  ');
    component.onSubmit();

    expect(emitted).toEqual({ title: 'Comprar pan', completed: false, userId: 1 });
    expect(component.title()).toBe('');
  });
});
