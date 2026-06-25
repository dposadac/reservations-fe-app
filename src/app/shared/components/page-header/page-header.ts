import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Encabezado de página reutilizable.
 *
 * Componente de presentación (sin estado) usado de forma transversal por las
 * pages de cada feature para mostrar título y subtítulo de forma consistente.
 */
@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-header">
      <h1 class="page-header__title">{{ title() }}</h1>
      @if (subtitle()) {
        <p class="page-header__subtitle">{{ subtitle() }}</p>
      }
    </header>
  `,
  styles: [
    `
      .page-header {
        margin-bottom: 1.5rem;
      }
      .page-header__title {
        margin: 0;
        font-size: 1.75rem;
        font-weight: 600;
      }
      .page-header__subtitle {
        margin: 0.25rem 0 0;
        color: var(--p-text-muted-color, #6b7280);
      }
    `,
  ],
})
export class PageHeader {
  /** Título principal de la página. */
  readonly title = input.required<string>();
  /** Texto secundario opcional. */
  readonly subtitle = input<string>('');
}
