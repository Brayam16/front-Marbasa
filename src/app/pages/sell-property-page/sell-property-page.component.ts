import { Component } from '@angular/core';

@Component({
  selector: 'app-sell-property-page',
  standalone: false,
  templateUrl: './sell-property-page.component.html',
  styleUrls: ['./sell-property-page.component.css']
})
export class SellPropertyPageComponent {

  formData = {
    name: '',
    phone: '',
    email: '',
    propertyType: '',
    location: '',
    estimatedValue: '',
    message: ''
  };

  submitted = false;


  submitForm(): void {

    this.submitted = true;

    console.log(
      'Formulario vender propiedad:',
      this.formData
    );

  }

}