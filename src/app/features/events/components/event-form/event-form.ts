import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';

import { CreateEvent, EventType, eventTypeFromName } from '../../models';
import { SelectOption } from '../../../../shared/models';
import { isBlank } from '../../../../shared/utilities';
import { MasterService } from '../../../../shared/services';

/**
 * Formulario de creación de evento ("Crear evento").
 *
 * Componente "tonto": no conoce el servicio ni el API; valida los campos
 * mínimos y emite el payload (`submitEvent`) hacia la page contenedora, que es
 * la responsable de invocar el servicio. Se reutiliza tanto en la page de
 * creación como dentro del modal de la pantalla de Eventos.
 */
@Component({
  selector: 'app-event-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    DatePickerModule,
  ],
  templateUrl: './event-form.html',
  styleUrl: './event-form.scss',
})
export class EventForm {
  private readonly master = inject(MasterService);

  /** Deshabilita el formulario mientras hay una operación en curso. */
  readonly disabled = input(false);

  /** Emite el payload listo para que la page invoque el servicio. */
  readonly submitEvent = output<CreateEvent>();

  // Combos dinámicos alimentados por el maestro transversal (`GET /api/Master`).
  readonly venueOptions = this.master.venueOptions;
  readonly statusOptions = this.master.eventStatusOptions;

  /**
   * Opciones de tipo de evento: la etiqueta visible proviene del catálogo
   * maestro (`tipoEventos`), pero el valor enviado es el del enum `EventType`
   * (1=Conferencia, 2=Taller, 3=Concierto), resuelto por nombre. Se descartan
   * los tipos que no correspondan a un valor conocido del enum.
   */
  readonly typeOptions = computed<SelectOption<EventType>[]>(() =>
    (this.master.data()?.tipoEventos ?? []).reduce<SelectOption<EventType>[]>((options, item) => {
      const value = eventTypeFromName(item.name);
      if (value !== undefined) {
        options.push({ label: item.name, value });
      }
      return options;
    }, []),
  );

  // Modelo local del formulario (inputs ngModel).
  readonly title = signal('');
  readonly venue = signal<string | null>(null);
  readonly type = signal<EventType | null>(null);
  readonly maxCapacity = signal<number | null>(null);
  readonly startDate = signal<Date | null>(null);
  readonly endDate = signal<Date | null>(null);
  readonly ticketPrice = signal<number | null>(null);
  readonly status = signal<string | null>(null);

  /** Indica si el formulario tiene los campos mínimos requeridos. */
  isInvalid(): boolean {
    return (
      isBlank(this.title()) ||
      this.venue() === null ||
      this.maxCapacity() === null ||
      this.startDate() === null ||
      this.endDate() === null ||
      this.ticketPrice() === null ||
      this.status() === null
    );
  }

  onSubmit(): void {
    if (this.isInvalid()) {
      return;
    }
    this.submitEvent.emit({
      title: this.title().trim(),
      venueName: this.venue()!,
      type: this.type() ?? undefined,
      maximumCapacity: this.maxCapacity()!,
      startDate: this.startDate()!.toISOString(),
      endDate: this.endDate()!.toISOString(),
      ticketPrice: this.ticketPrice()!,
      status: this.status()!,
    });
  }

  /** Restablece los campos del formulario a su estado inicial. */
  reset(): void {
    this.title.set('');
    this.venue.set(null);
    this.type.set(null);
    this.maxCapacity.set(null);
    this.startDate.set(null);
    this.endDate.set(null);
    this.ticketPrice.set(null);
    this.status.set(null);
  }
}
