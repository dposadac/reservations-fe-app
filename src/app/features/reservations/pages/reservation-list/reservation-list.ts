import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { MenuModule } from 'primeng/menu';
import { TagModule } from 'primeng/tag';
import { SelectModule } from 'primeng/select';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';

import { PageHeader, Notification, AlertType } from '../../../../shared/components';
import { MasterService } from '../../../../shared/services';
import { ReservationService } from '../../services';
import { Reservation } from '../../models';

/** Acción de confirmación pendiente del modal. */
type ConfirmAction = 'confirm' | 'cancel';

/**
 * Página "Reservas".
 *
 * Componente contenedor: lista las reservas y expone el menú de acciones por
 * fila (Confirmar pago / Cancelar reserva). Cada acción abre un modal de
 * confirmación antes de invocar el servicio. El feedback se muestra con el
 * componente de notificación compartido.
 */
@Component({
  selector: 'app-reservation-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DecimalPipe,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    MenuModule,
    TagModule,
    SelectModule,
    PageHeader,
    Notification,
  ],
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.scss',
})
export class ReservationList implements OnInit {
  private readonly reservationService = inject(ReservationService);
  private readonly route = inject(ActivatedRoute);
  private readonly master = inject(MasterService);

  /** Evento seleccionado vía query param (si la navegación viene de Eventos). */
  private eventId?: number;

  readonly reservations = signal<Reservation[]>([]);
  readonly loading = signal(false);

  /** Combo dinámico de estados de reserva (`GET /api/Master`). */
  readonly statusOptions = this.master.reservationStatusOptions;
  readonly filterStatus = signal<string | null>(null);

  readonly alertMessage = signal('');
  readonly alertType = signal<AlertType>('success');

  readonly selected = signal<Reservation | null>(null);
  readonly confirmAction = signal<ConfirmAction | null>(null);
  readonly showConfirmDialog = signal(false);
  readonly processing = signal(false);

  /** Ítems del menú de acciones, dependientes de la reserva seleccionada. */
  readonly actionItems: MenuItem[] = [
    {
      label: 'Confirmar pago',
      icon: 'pi pi-check',
      command: () => this.promptAction('confirm'),
    },
    {
      label: 'Cancelar reserva',
      icon: 'pi pi-times',
      command: () => this.promptAction('cancel'),
    },
  ];

  ngOnInit(): void {
    this.eventId = Number(this.route.snapshot.queryParamMap.get('eventId')) || undefined;
    this.loadReservations();
  }

  /** Recarga el listado aplicando el evento de la ruta y el estado seleccionado. */
  loadReservations(): void {
    this.loading.set(true);
    this.reservationService.list(this.eventId, this.filterStatus() ?? undefined).subscribe({
      next: (reservations) => {
        this.reservations.set(reservations.slice(0, 20));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.showAlert('error', 'No se pudieron cargar las reservas.');
      },
    });
  }

  /** Aplica el filtro por estado de reserva y recarga el listado. */
  onStatusChange(status: string | null): void {
    this.filterStatus.set(status);
    this.loadReservations();
  }

  /** Abre el menú de acciones para una reserva concreta. */
  openActions(event: Event, reservation: Reservation, menu: Menu): void {
    this.selected.set(reservation);
    menu.toggle(event);
  }

  /** Prepara la confirmación de una acción y abre el modal. */
  promptAction(action: ConfirmAction): void {
    this.confirmAction.set(action);
    this.showConfirmDialog.set(true);
  }

  /** Mensaje del modal según la acción pendiente. */
  confirmMessage(): string {
    return this.confirmAction() === 'confirm'
      ? '¿Confirmar el pago de esta reserva?'
      : '¿Cancelar esta reserva?';
  }

  /** Ejecuta la acción confirmada por el usuario. */
  executeAction(): void {
    const reservation = this.selected();
    const action = this.confirmAction();
    if (!reservation || !action) {
      return;
    }

    this.processing.set(true);
    const request$ =
      action === 'confirm'
        ? this.reservationService.confirmPayment(reservation.id!)
        : this.reservationService.cancel(reservation.id!);

    request$.subscribe({
      next: (updated) => {
        this.processing.set(false);
        this.showConfirmDialog.set(false);
        this.reservations.update((list) =>
          list.map((r) => (r.id === updated.id ? { ...r, status: updated.status } : r)),
        );
        this.showAlert(
          'success',
          action === 'confirm' ? 'Pago confirmado correctamente.' : 'Reserva cancelada.',
        );
      },
      error: () => {
        this.processing.set(false);
        this.showConfirmDialog.set(false);
        this.showAlert('error', 'No se pudo completar la acción. Intente nuevamente.');
      },
    });
  }

  closeConfirm(): void {
    this.showConfirmDialog.set(false);
  }

  clearAlert(): void {
    this.alertMessage.set('');
  }

  private showAlert(type: AlertType, message: string): void {
    this.alertType.set(type);
    this.alertMessage.set(message);
  }
}
