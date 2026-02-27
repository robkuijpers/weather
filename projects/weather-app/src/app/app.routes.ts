import { Routes } from '@angular/router';
import { WeatherPage } from 'weather-lib';

export const routes: Routes = [
    {
        path: 'welcome',
        loadComponent: () => import('weather-lib').then(m => m.WelcomePage),
        title: 'Demo App'
    },
    {
        path: 'weather',
        loadComponent: () => import('weather-lib').then(m => m.WeatherPage),
        title: 'Weather'
    },
    {
        path: 'starwars',
        loadChildren: () => import('weather-lib').then(m => m.STARWARS_ROUTES),
        title: 'Starwars'
    },
    { path: '', redirectTo: 'welcome', pathMatch: 'full' },
    { path: '**', redirectTo: 'welcome', pathMatch: 'full' }
];
