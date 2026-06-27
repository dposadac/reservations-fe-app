import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';

import { PageHeader, Notification, AlertType } from '../../../../shared/components';
import { MasterService } from '../../../../shared/services';
import { EventForm } from '../../components';
import { EventService } from '../../services';
import { CreateEvent, EventFilters, EventItem } from '../../models';

/**
 * Página "Eventos".
 *
 * Componente contenedor: lista los eventos con filtros, permite crear un evento
 * desde un modal (reutilizando `EventForm`) y expone las acciones por fila
 * (Reservar / Reporte). El feedback se muestra con el componente de
 * notificación compartido.
 */
@Component({
  selector: 'app-event-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    DialogModule,
    TagModule,
    PageHeader,
    Notification,
    EventForm,
  ],
  templateUrl: './event-list.html',
  styleUrl: './event-list.scss',
})
export class EventList implements OnInit {
  private readonly eventService = inject(EventService);
  private readonly router = inject(Router);
  private readonly master = inject(MasterService);

  readonly events = signal<EventItem[]>([]);
  readonly loading = signal(false);

  readonly alertMessage = signal('');
  readonly alertType = signal<AlertType>('success');

  readonly showCreateModal = signal(false);
  readonly creating = signal(false);

  readonly venueOptions = this.master.venueOptions;
  readonly typeOptions = this.master.eventTypeOptions;
  readonly statusOptions = this.master.eventStatusOptions;

  // Filtros de búsqueda.
  readonly filterType = signal<string | null>(null);
  readonly filterVenue = signal<string | null>(null);
  readonly filterStatus = signal<string | null>(null);
  readonly filterTitle = signal('');
  readonly filterDateRange = signal<Date[] | null>(null);

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(filters?: EventFilters): void {
    this.loading.set(true);
    this.eventService.list(filters).subscribe({
      next: (events) => {
        this.events.set(events.slice(0, 20));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.showAlert('error', 'No se pudieron cargar los eventos.');
      },
    });
  }

  applyFilters(): void {
    const range = this.filterDateRange();
    const filters: EventFilters = {
      type: this.filterType() ?? undefined,
      venue: this.filterVenue() ?? undefined,
      status: this.filterStatus() ?? undefined,
      title: this.filterTitle().trim() || undefined,
      dateFrom: range?.[0]?.toISOString(),
      dateTo: range?.[1]?.toISOString(),
    };
    this.loadEvents(filters);
  }

  clearFilters(): void {
    this.filterType.set(null);
    this.filterVenue.set(null);
    this.filterStatus.set(null);
    this.filterTitle.set('');
    this.filterDateRange.set(null);
    this.loadEvents();
  }

  openCreateModal(): void {
    this.showCreateModal.set(true);
  }

  closeCreateModal(): void {
    this.showCreateModal.set(false);
  }

  onCreateEvent(payload: CreateEvent): void {
    this.creating.set(true);
    this.eventService.create(payload).subscribe({
      next: (created) => {
        this.creating.set(false);
        this.showCreateModal.set(false);
        this.events.update((list) => [created, ...list]);
        this.showAlert('success', 'Evento creado correctamente.');
      },
      error: () => {
        this.creating.set(false);
        this.showAlert('error', 'No se pudo crear el evento.');
      },
    });
  }

  goReservar(event: EventItem): void {
    void this.router.navigate(['/reservations'], { queryParams: { eventId: event.id } });
  }

  goReporte(event: EventItem): void {
    void this.router.navigate(['/events', event.id, 'report']);
  }

  clearAlert(): void {
    this.alertMessage.set('');
  }

  private showAlert(type: AlertType, message: string): void {
    this.alertType.set(type);
    this.alertMessage.set(message);
  }
}
