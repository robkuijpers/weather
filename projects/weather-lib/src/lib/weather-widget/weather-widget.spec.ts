import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';

import { WeatherWidget } from './weather-widget';

describe('WeatherLib', () => {
  let component: WeatherWidget;
  let fixture: ComponentFixture<WeatherWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherWidget],
      providers: [provideZonelessChangeDetection()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeatherWidget);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the correct city', () => {
    fixture.componentRef.setInput('city', 'Amsterdam');
    fixture.detectChanges();
    const subtitle = fixture.nativeElement.querySelector('mat-card-subtitle');
    expect(subtitle.textContent).toContain('Amsterdam');
  });

  it('should display the correct temperature', () => {
    fixture.componentRef.setInput('temperature', '22');
    fixture.detectChanges();
    const temp = fixture.nativeElement.querySelector('h2');
    expect(temp.textContent).toContain('22');
  });

  it('should display the correct condition', () => {
    fixture.componentRef.setInput('condition', 'Sunny');
    fixture.detectChanges();
    const condition = fixture.nativeElement.querySelector('p');
    expect(condition.textContent).toContain('Sunny');
  });

  it('should display the correct last updated date', () => {
    const date = new Date(2024, 5, 1, 12, 0, 0);
    fixture.componentRef.setInput('lastUpdated', 'date');
    fixture.detectChanges();
    const lastUpdate = fixture.nativeElement.querySelector('.last-update');
    expect(lastUpdate.textContent).toContain('Last update');
    expect(lastUpdate.textContent).toMatch(/\d{1,2}\/\d{1,2}\/\d{2,4}/); // date format
  });

  it('should display the weather icon', () => {
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('.weather-icon');
    expect(img).toBeTruthy();
    expect(img.getAttribute('src')).toBe('/sunny.png');
  });

  it('should emit refresh event when refresh button is clicked', () => {
    spyOn(component.refresh, 'emit');
    component.expanded.set(true);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    button.click();
    expect(component.refresh.emit).toHaveBeenCalled();
  });

  it('should show footer when expanded is true', () => {
    component.expanded.set(true);
    fixture.detectChanges();
    const footer = fixture.nativeElement.querySelector('mat-card-footer');
    expect(footer).toBeTruthy();
  });

  it('should not show footer when expanded is false', () => {
    component.expanded.set(false);
    fixture.detectChanges();
    const footer = fixture.nativeElement.querySelector('mat-card-footer');
    expect(footer).toBeNull();
  });
});
