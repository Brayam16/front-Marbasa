import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PropertyListComponent } from '../properties-page/property-list.component';

@Component({
  standalone: true,
  imports: [RouterLink, PropertyListComponent],
  selector: 'app-buy-page',
  templateUrl: './buy-page.component.html',
  styleUrls: ['./buy-page.component.css']
})
export class BuyPageComponent {}
