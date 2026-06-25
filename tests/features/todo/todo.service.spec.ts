import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { ApiService } from '../../../src/app/shared/services';
import { TodoService } from '../../../src/app/features/todo/services';
import { Todo } from '../../../src/app/features/todo/models';

/**
 * Doble de prueba del `ApiService` (equivalente a un Mock de Moq):
 * cada método es un espía que devuelve un observable controlado.
 */
function createApiMock() {
  return {
    getAll: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  };
}

describe('TodoService', () => {
  let service: TodoService;
  let apiMock: ReturnType<typeof createApiMock>;

  const todo: Todo = { id: 1, userId: 1, title: 'demo', completed: false };

  beforeEach(() => {
    apiMock = createApiMock();
    TestBed.configureTestingModule({
      providers: [TodoService, { provide: ApiService, useValue: apiMock }],
    });
    service = TestBed.inject(TodoService);
  });

  it('list delega en getAll con el recurso "todos"', () => {
    apiMock.getAll.mockReturnValue(of([todo]));

    service.list().subscribe((res) => expect(res).toEqual([todo]));

    expect(apiMock.getAll).toHaveBeenCalledWith('todos');
  });

  it('getById delega en getById del ApiService', () => {
    apiMock.getById.mockReturnValue(of(todo));

    service.getById(1).subscribe((res) => expect(res).toEqual(todo));

    expect(apiMock.getById).toHaveBeenCalledWith('todos', 1);
  });

  it('create delega en create con el payload', () => {
    const payload = { title: 'nuevo', completed: false, userId: 1 };
    apiMock.create.mockReturnValue(of({ ...payload, id: 2 }));

    service.create(payload).subscribe();

    expect(apiMock.create).toHaveBeenCalledWith('todos', payload);
  });

  it('update delega en patch (actualización parcial)', () => {
    apiMock.patch.mockReturnValue(of({ ...todo, completed: true }));

    service.update(1, { completed: true }).subscribe((res) => {
      expect(res.completed).toBe(true);
    });

    expect(apiMock.patch).toHaveBeenCalledWith('todos', 1, { completed: true });
  });

  it('remove delega en delete del ApiService', () => {
    apiMock.delete.mockReturnValue(of(undefined));

    service.remove(1).subscribe();

    expect(apiMock.delete).toHaveBeenCalledWith('todos', 1);
  });
});
