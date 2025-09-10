import { Component, inject, signal, computed } from "@angular/core";
import { RouterLink, RouterLinkActive } from '@angular/router';
import { StarwarsService, Vehicle } from './starwars.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { setErrorMessage } from './error-message';

@Component({
  selector: 'weather-page',
  templateUrl: './starwars-page.html',
  styleUrls: ['./starwars-page.scss'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatFormFieldModule, MatSelectModule, RouterLink, RouterLinkActive],
  standalone: true,
})
export class StarwarsPage  {
    pageTitle = 'Star Wars Vehicles';

    private vehicleService = inject(StarwarsService);

    vehicleModels = signal<string[]>(['landspeeder', 'airspeeder', 'bomber', 'transport', 'crawler', 'skyhopper', 'starfighter', 'barge']);

    selectedModel= signal<string>('');

    vehiclesResource = this.vehicleService.getVehicles(this.selectedModel);

   // Resource signals
   vehicles = computed(() => this.vehiclesResource.value()?.results ?? [] as Vehicle[]);
   error = computed(() => this.vehiclesResource.error() as HttpErrorResponse);
   errorMessage = computed(() => setErrorMessage(this.error(), 'Vehicle'));
   isLoading = computed(() => this.vehiclesResource.isLoading());
};
