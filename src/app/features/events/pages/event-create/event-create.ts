import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageHeader, Notification, AlertType } from '../../../../shared/components';
import { EventForm } from '../../components';
import { EventService } from '../../services';
import { CreateEvent } from '../../models';

/**
 * Página "Crear evento".
 *
 * Componente contenedor: compone el `EventForm` (presentacional) con el
 * `EventService`, gestiona el feedback al usuario mediante el componente de
 * notificación y, al guardar correctamente, redirige al listado de eventos.
 */
@Component({
  selector: 'app-event-create',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, Notification, EventForm],
  templateUrl: './event-create.html',
  styleUrl: './event-create.scss',
})
export class EventCreate {
  private readonly eventService = inject(EventService);
  private readonly router = inject(Router);

  readonly saving = signal(false);
  readonly alertMessage = signal('');
  readonly alertType = signal<AlertType>('success');

  onCreate(payload: CreateEvent): void {
    this.saving.set(true);
    this.alertMessage.set('');
    this.eventService.create(payload).subscribe({
      next: () => {
        this.saving.set(false);
        this.alertType.set('success');
        this.alertMessage.set('Evento creado correctamente.');
        void this.router.navigate(['/events']);
      },
      error: () => {
        this.saving.set(false);
        this.alertType.set('error');
        this.alertMessage.set('No se pudo crear el evento. Intente nuevamente.');
      },
    });
  }

  clearAlert(): void {
    this.alertMessage.set('');
  }
}
