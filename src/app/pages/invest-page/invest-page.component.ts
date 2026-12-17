import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PropertyListComponent } from '../properties-page/property-list.component';

@Component({
  standalone: true,
  imports: [RouterLink, PropertyListComponent],
  selector: 'app-invest-page',
  templateUrl: './invest-page.component.html',
  styleUrls: ['./invest-page.component.css']
})
export class InvestPageComponent {}
