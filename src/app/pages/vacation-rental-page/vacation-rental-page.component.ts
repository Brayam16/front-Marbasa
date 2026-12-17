import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PropertyListComponent } from '../properties-page/property-list.component';

@Component({
  standalone: true,
  imports: [RouterLink, PropertyListComponent],
  selector: 'app-vacation-rental-page',
  templateUrl: './vacation-rental-page.component.html',
  styleUrls: ['./vacation-rental-page.component.css']
})
export class VacationRentalPageComponent {}
