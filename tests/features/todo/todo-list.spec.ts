import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { TodoList } from '../../../src/app/features/todo/pages/todo-list/todo-list';
import { TodoService } from '../../../src/app/features/todo/services';
import { Todo } from '../../../src/app/features/todo/models';

function createTodoServiceMock() {
  return {
    list: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };
}

const todoA: Todo = { id: 1, userId: 1, title: 'A', completed: false };
const todoB: Todo = { id: 2, userId: 1, title: 'B', completed: false };

describe('TodoList', () => {
  let fixture: ComponentFixture<TodoList>;
  let component: TodoList;
  let serviceMock: ReturnType<typeof createTodoServiceMock>;

  beforeEach(async () => {
    serviceMock = createTodoServiceMock();
    serviceMock.list.mockReturnValue(of([todoA, todoB]));

    await TestBed.configureTestingModule({
      imports: [TodoList],
      providers: [{ provide: TodoService, useValue: serviceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoList);
    component = fixture.componentInstance;
  });

  it('carga los TODOs en ngOnInit', () => {
    fixture.detectChanges(); // dispara ngOnInit
    expect(serviceMock.list).toHaveBeenCalled();
    expect(component.todos()).toEqual([todoA, todoB]);
    expect(component.loading()).toBe(false);
  });

  it('expone un error cuando falla la carga', () => {
    serviceMock.list.mockReturnValue(throwError(() => new Error('boom')));
    fixture.detectChanges();
    expect(component.error()).toBe('No se pudieron cargar los TODOs.');
    expect(component.loading()).toBe(false);
  });

  it('agrega un TODO al inicio de la lista', () => {
    fixture.detectChanges();
    const created: Todo = { id: 3, userId: 1, title: 'C', completed: false };
    serviceMock.create.mockReturnValue(of(created));

    component.addTodo({ title: 'C', completed: false, userId: 1 });

    expect(serviceMock.create).toHaveBeenCalled();
    expect(component.todos()[0]).toEqual(created);
  });

  it('alterna el estado completed', () => {
    fixture.detectChanges();
    serviceMock.update.mockReturnValue(of({ ...todoA, completed: true }));

    component.toggleCompleted(todoA);

    expect(serviceMock.update).toHaveBeenCalledWith(1, { completed: true });
    expect(component.todos().find((t) => t.id === 1)?.completed).toBe(true);
  });

  it('elimina un TODO de la lista', () => {
    fixture.detectChanges();
    serviceMock.remove.mockReturnValue(of(undefined));

    component.removeTodo(todoA);

    expect(serviceMock.remove).toHaveBeenCalledWith(1);
    expect(component.todos().some((t) => t.id === 1)).toBe(false);
  });
});
