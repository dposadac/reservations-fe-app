# ReservationsFeApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.0.4.

## Arquitectura (línea base)

Angular 22 (standalone + signals + SSR) con Vitest como runner de tests.

```
src/
├── environments/                  # Variables de entorno (API simulado por entorno)
│   ├── environment.ts             # prod (apiUrl)
│   └── environment.development.ts # dev  (apiUrl -> jsonplaceholder como "back" simulado)
├── app/
│   ├── shared/                    # Capa transversal
│   │   ├── config/                # Configuración de PrimeNG (providePrimeNgConfig)
│   │   ├── components/            # Componentes compartidos (p.ej. PageHeader)
│   │   ├── services/              # ApiService: HttpClient + CRUD genérico
│   │   ├── utilities/             # Funciones puras (string.utils, ...)
│   │   └── models/                # Tipos transversales
│   └── features/
│       └── todo/                  # Feature de ejemplo (TODO) — patrón a replicar
│           ├── models/            # Todo, CreateTodo, UpdateTodo
│           ├── services/          # TodoService (usa ApiService)
│           ├── components/        # TodoForm (presentación)
│           ├── pages/             # TodoList (contenedor/inteligente)
│           └── todo.routes.ts     # Rutas lazy de la feature
tests/                             # Tests unitarios (Vitest), espejo de src/
├── shared/                        # api.service.spec, string.utils.spec
└── features/todo/                 # todo.service / todo-form / todo-list specs
```

**Decisiones clave**

- `ApiService` (en `shared`) es el único punto que toca `HttpClient`; expone
  `getAll/getById/create/update/patch/delete` y construye las URLs sobre
  `environment.apiUrl`. Las features consumen su propio service (ej. `TodoService`),
  no `HttpClient` directamente.
- El API "back" se simula con variables de entorno apuntando a
  `jsonplaceholder.typicode.com/todos`, sin necesidad de levantar un servidor.
- PrimeNG se configura de forma transversal en `shared/config` (tema Aura) y se
  registra una sola vez en `app.config.ts`.
- Los tests viven en `tests/` (configurado en `angular.json` -> target `test`,
  patrón `../tests/**/*.spec.ts`) y usan `HttpTestingController` y dobles `vi.fn()`
  para aislar el backend.

> Nota: el requerimiento original mencionaba **xUnit/Moq** (stack .NET). Al ser un
> proyecto Angular/TypeScript se usó el equivalente del ecosistema: **Vitest** +
> utilidades de testing de Angular, con `HttpTestingController`/`vi.fn()` cumpliendo
> el rol de mocking que tendría Moq.

## Package manager

This project uses [pnpm](https://pnpm.io/). Install dependencies with:

```bash
pnpm install
```

## Development server

To start a local development server, run:

```bash
pnpm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
pnpm build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
pnpm test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
