import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeatherPage } from './weather-page';

describe('WeatherPage', () => {
    let component: WeatherPage;
    let fixture: ComponentFixture<WeatherPage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [WeatherPage],
        }).compileComponents();

        fixture = TestBed.createComponent(WeatherPage);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the WeatherPage component', () => {
        expect(component).toBeTruthy();
    });

    it('should have the correct selector', () => {
        const element = fixture.nativeElement as HTMLElement;
        expect(element.tagName.toLowerCase()).toBe('weather-page');
    });
});
