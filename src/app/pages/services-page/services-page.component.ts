import { Component } from '@angular/core';

interface Service {
  number: string;
  title: string;
  description: string;
  image: string;
  route: string;
  action: string;
}

@Component({
  selector: 'app-services-page',
  standalone: false,
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.css']
})
export class ServicesPageComponent {}
