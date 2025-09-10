import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WelcomePage } from './welcome-page';

describe('WeatherPage', () => {
    let component: WelcomePage;
    let fixture: ComponentFixture<WelcomePage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [WelcomePage],
        }).compileComponents();

        fixture = TestBed.createComponent(WelcomePage);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the WeatherPage component', () => {
        expect(component).toBeTruthy();
    });

    it('should have the correct selector', () => {
        const element = fixture.nativeElement as HTMLElement;
        expect(element.tagName.toLowerCase()).toBe('welcome-page');
    });
});
