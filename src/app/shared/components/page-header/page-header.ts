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
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
})
export class PageHeader {
  /** Título principal de la página. */
  readonly title = input.required<string>();
  /** Texto secundario opcional. */
  readonly subtitle = input<string>('');
}
