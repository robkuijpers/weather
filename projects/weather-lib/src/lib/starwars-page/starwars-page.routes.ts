import { Routes } from "@angular/router";
import { StarwarsPage } from "./starwars-page";

// child routes for the starwars page
export const STARWARS_ROUTES: Routes = [
    { path: '', component: StarwarsPage },
];
