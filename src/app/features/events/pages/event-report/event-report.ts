import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';

import { PageHeader, Notification, AlertType } from '../../../../shared/components';
import { EventService } from '../../services';
import { EventReport as EventReportModel } from '../../models';

/**
 * Página "Reporte evento".
 *
 * Componente contenedor: obtiene el reporte del evento a partir del `id` de la
 * ruta y lo presenta (entradas vendidas/disponibles, ocupación, ingresos y
 * estado). El feedback de error se muestra con el componente de notificación.
 */
@Component({
  selector: 'app-event-report',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, TableModule, ButtonModule, PageHeader, Notification],
  templateUrl: './event-report.html',
  styleUrl: './event-report.scss',
})
export class EventReport implements OnInit {
  private readonly eventService = inject(EventService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly report = signal<EventReportModel | null>(null);
  readonly loading = signal(false);
  readonly alertMessage = signal('');
  readonly alertType = signal<AlertType>('error');

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.alertType.set('error');
      this.alertMessage.set('Identificador de evento no válido.');
      return;
    }
    this.loadReport(id);
  }

  loadReport(id: string): void {
    this.loading.set(true);
    this.eventService.report(id).subscribe({
      next: (report) => {
        this.report.set(report);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.alertType.set('error');
        this.alertMessage.set('No se pudo cargar el reporte del evento.');
      },
    });
  }

  goBack(): void {
    void this.router.navigate(['/events']);
  }

  clearAlert(): void {
    this.alertMessage.set('');
  }
}
