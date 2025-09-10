import { HttpErrorResponse, httpResource } from "@angular/common/http";
import { computed, Injectable, Signal } from "@angular/core";


@Injectable({
  providedIn: 'root'
})
export class StarwarsService {

   private vehicleUrl = 'https://swapi.py4e.com/api/vehicles';

   // For reactivity, the signal needs to be read within the reactive function
   getVehicles(vehicleModel: Signal<string>) {
      return httpResource<VehicleResponse>(() =>
         vehicleModel() ? `${this.vehicleUrl}?search=${vehicleModel()}` : undefined);
   }

}

export interface VehicleResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Vehicle[];
}

export interface Vehicle {
    name: string;
    model: string,
		manufacturer: string,
		cost_in_credits: string,
		length: string,
		max_atmosphering_speed: string,
		crew: string,
		passengers: string,
    films: [],
    create: Date,
    edited: Date,
    url: string,
}
