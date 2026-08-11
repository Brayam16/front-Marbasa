import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-register-page',
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.css']
})
export class RegisterPageComponent {
  name = '';
  email = '';
  password = '';
  showPassword = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.error = '';
    this.authService.register({ name: this.name, email: this.email, password: this.password }).subscribe({
      next: response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('userName', response.user.name);
        this.router.navigate(['/welcome']);
      },
      error: err => {
        this.error = err.error?.error || 'Error al registrar usuario';
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
