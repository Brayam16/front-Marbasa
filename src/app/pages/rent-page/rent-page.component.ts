import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PropertyListComponent } from '../properties-page/property-list.component';

@Component({
  standalone: true,
  imports: [RouterLink, PropertyListComponent],
  selector: 'app-rent-page',
  templateUrl: './rent-page.component.html',
  styleUrls: ['./rent-page.component.css']
})
export class RentPageComponent {}
