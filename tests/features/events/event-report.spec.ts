import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { EventReport } from '../../../src/app/features/events/pages/event-report/event-report';
import { EventService } from '../../../src/app/features/events/services';
import { EventReport as EventReportModel } from '../../../src/app/features/events/models';

const report: EventReportModel = {
  eventId: 1,
  eventTitle: 'Concierto',
  totalTicketsSold: 80,
  totalTicketsAvailable: 20,
  occupancyPercentage: 80,
  totalRevenue: 4000,
  status: 'PUBLISHED',
};

function setup(paramId: string | null) {
  const serviceMock = { report: vi.fn() };
  const routerMock = { navigate: vi.fn() };

  return TestBed.configureTestingModule({
    imports: [EventReport],
    providers: [
      { provide: EventService, useValue: serviceMock },
      { provide: Router, useValue: routerMock },
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: { get: () => paramId } } },
      },
    ],
  })
    .compileComponents()
    .then(() => {
      const fixture: ComponentFixture<EventReport> = TestBed.createComponent(EventReport);
      return { fixture, component: fixture.componentInstance, serviceMock, routerMock };
    });
}

describe('EventReport', () => {
  it('carga el reporte usando el id de la ruta', async () => {
    const { fixture, component, serviceMock } = await setup('1');
    serviceMock.report.mockReturnValue(of(report));

    fixture.detectChanges();

    expect(serviceMock.report).toHaveBeenCalledWith(1);
    expect(component.report()).toEqual(report);
  });

  it('muestra error cuando el id no es válido', async () => {
    const { fixture, component, serviceMock } = await setup(null);

    fixture.detectChanges();

    expect(serviceMock.report).not.toHaveBeenCalled();
    expect(component.alertType()).toBe('error');
  });

  it('muestra alerta cuando falla la carga del reporte', async () => {
    const { fixture, component, serviceMock } = await setup('1');
    serviceMock.report.mockReturnValue(throwError(() => new Error('boom')));

    fixture.detectChanges();

    expect(component.alertType()).toBe('error');
    expect(component.alertMessage()).toContain('No se pudo cargar');
  });

  it('goBack navega al listado de eventos', async () => {
    const { component, routerMock } = await setup('1');
    component.goBack();
    expect(routerMock.navigate).toHaveBeenCalledWith(['/events']);
  });
});
