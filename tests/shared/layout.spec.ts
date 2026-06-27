import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Layout } from '../../src/app/shared/components/layout/layout';

describe('Layout', () => {
  let fixture: ComponentFixture<Layout>;
  let component: Layout;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Layout);
    component = fixture.componentInstance;
  });

  it('se crea con el menú visible por defecto', () => {
    expect(component).toBeTruthy();
    expect(component.collapsed()).toBe(false);
  });

  it('toggleMenu colapsa y vuelve a mostrar el menú', () => {
    component.toggleMenu();
    expect(component.collapsed()).toBe(true);

    component.toggleMenu();
    expect(component.collapsed()).toBe(false);
  });

  it('aplica la clase de colapso al contenedor', () => {
    fixture.detectChanges();
    component.toggleMenu();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.layout--collapsed')).not.toBeNull();
  });
});
