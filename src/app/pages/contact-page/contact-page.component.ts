import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-page',
  standalone: false,
  templateUrl: './contact-page.component.html',
  styleUrls: ['./contact-page.component.css']
})
export class ContactPageComponent {

  formData = {
    name: '',
    phone: '',
    email: '',
    interest: '',
    message: ''
  };

  submitted = false;

  submitForm(): void {
    this.submitted = true;

    console.log('Formulario de contacto:', this.formData);
  }

}