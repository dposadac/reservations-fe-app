import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';

/** Tipos de alerta soportados por el componente de notificación. */
export type AlertType = 'success' | 'warning' | 'error';

/**
 * Componente transversal de notificación tipo alerta.
 *
 * Componente de presentación (sin estado): recibe el `message` a mostrar y el
 * `type` de alerta (success, warning, error) y se encarga de renderizar el
 * icono y los estilos correspondientes. Las pages lo invocan de forma
 * declarativa enlazando sus signals de feedback.
 */
@Component({
  selector: 'app-notification',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass],
  templateUrl: './notification.html',
  styleUrl: './notification.scss',
})
export class Notification {
  /** Mensaje a mostrar. Si está vacío, el componente no se renderiza. */
  readonly message = input<string>('');
  /** Tipo de alerta que determina color e icono. */
  readonly type = input<AlertType>('success');
  /** Muestra el botón de cierre. */
  readonly dismissible = input<boolean>(true);

  /** Se emite cuando el usuario cierra la alerta. */
  readonly closed = output<void>();

  /** Icono de PrimeIcons asociado a cada tipo de alerta. */
  private readonly icons: Record<AlertType, string> = {
    success: 'pi pi-check-circle',
    warning: 'pi pi-exclamation-triangle',
    error: 'pi pi-times-circle',
  };

  /** Clase del icono según el tipo actual. */
  iconClass(): string {
    return this.icons[this.type()];
  }

  onClose(): void {
    this.closed.emit();
  }
}
