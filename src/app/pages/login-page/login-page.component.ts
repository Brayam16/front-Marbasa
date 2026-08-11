import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {
  email = '';
  password = '';
  showPassword = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.error = '';
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('userName', response.user.name);
        this.router.navigate(['/welcome']);
      },
      error: err => {
        this.error = err.error?.error || 'Error en el inicio de sesión';
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
