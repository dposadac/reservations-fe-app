import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

/** Ítem de navegación del menú lateral. */
interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

/**
 * Layout principal de la aplicación.
 *
 * Renderiza una barra superior con el botón para colapsar/mostrar el menú
 * lateral (Crear evento, Eventos, Reservas) y el `router-outlet` donde se
 * cargan las pages de cada feature. Actúa como shell común para todas las
 * pantallas del módulo de eventos y reservas.
 */
@Component({
  selector: 'app-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
  /** Estado de colapso del menú lateral. */
  readonly collapsed = signal(false);

  /** Opciones del menú lateral según el UX de Evento-Reservas. */
  readonly menu: MenuItem[] = [
    { label: '1. Crear evento', icon: 'pi pi-plus-circle', route: '/events/create' },
    { label: '2. Eventos', icon: 'pi pi-calendar', route: '/events' },
    { label: '3. Reservas', icon: 'pi pi-ticket', route: '/reservations' },
  ];

  /** Alterna la visibilidad del menú lateral. */
  toggleMenu(): void {
    this.collapsed.update((value) => !value);
  }
}
