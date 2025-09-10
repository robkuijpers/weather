import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StarwarsPage } from './starwars-page';

describe('WeatherPage', () => {
    let component: StarwarsPage;
    let fixture: ComponentFixture<StarwarsPage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [StarwarsPage],
        }).compileComponents();

        fixture = TestBed.createComponent(StarwarsPage);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the WeatherPage component', () => {
        expect(component).toBeTruthy();
    });

    it('should have the correct selector', () => {
        const element = fixture.nativeElement as HTMLElement;
        expect(element.tagName.toLowerCase()).toBe('starwars-page');
    });
});
