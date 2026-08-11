import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  template: `
    <div class="page-shell">
      <header class="site-header">
        <div class="brand">
          <span class="brand-mark">M</span>
          <div>
            <strong>Marbasa</strong>
            <small>Acapulco | Playa y lujo</small>
          </div>
        </div>

        <nav class="nav-links">
          <a routerLink="/">Inicio</a>
          <a routerLink="/nosotros">Nosotros</a>
          <a routerLink="/propiedades">Propiedades</a>
          <a routerLink="/contacto">Contacto</a>
          <a *ngIf="!isLoggedIn" routerLink="/login">Login</a>
          <a *ngIf="isLoggedIn" routerLink="/welcome">Perfil</a>
          <a *ngIf="isLoggedIn" routerLink="/dashboard">Dashboard</a>
          <button *ngIf="isLoggedIn" class="logout-button" (click)="logout()">Cerrar sesión</button>
        </nav>
      </header>

      <main>
        <router-outlet></router-outlet>
      </main>

      <footer class="site-footer">
        <p>© 2026 Marbasa Acapulco. Inspiración de playa y arquitectura contemporánea.</p>
      </footer>
    </div>
  `,
  styles: [
    `
      .page-shell {
        min-height: 100vh;
        margin: 0 auto;
        padding: 0 28px 48px;
      }
      .site-header {
        position: sticky;
        top: 0;
        z-index: 30;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        padding: 18px 0;
        background: rgba(255, 255, 255, 0.96);
        border-bottom: 1px solid rgba(10, 97, 114, 0.12);
        backdrop-filter: blur(18px);
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .brand-mark {
        width: 52px;
        height: 52px;
        border-radius: 18px;
        display: grid;
        place-items: center;
        background: linear-gradient(135deg, #34a0a4 0%, #80ed99 100%);
        color: #073b4c;
        font-size: 1.35rem;
        font-weight: 800;
        box-shadow: 0 12px 26px rgba(52, 160, 164, 0.16);
      }
      .brand strong {
        display: block;
        font-size: 1.1rem;
        color: #073b4c;
      }
      .brand small {
        color: #557a95;
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
      }
      .nav-links a,
      .logout-button {
        color: #0b3c49;
        text-decoration: none;
        font-weight: 600;
        padding: 10px 16px;
        border-radius: 999px;
        border: 1px solid transparent;
        transition: transform 180ms ease, background-color 180ms ease, color 180ms ease, border-color 180ms ease;
      }
      .nav-links a:hover {
        background: rgba(52, 160, 164, 0.14);
        color: #065a71;
        transform: translateY(-1px);
      }
      .logout-button {
        background: rgba(52, 160, 164, 0.12);
        color: #065a71;
        border-color: rgba(52, 160, 164, 0.24);
      }
      .logout-button:hover {
        background: #34a0a4;
        color: #ffffff;
        transform: translateY(-1px);
      }
      .site-footer {
        padding: 32px 0 0;
        text-align: center;
        color: #6b7f8a;
        font-size: 0.95rem;
      }
      @media (max-width: 780px) {
        .site-header {
          flex-direction: column;
          align-items: stretch;
        }
        .nav-links {
          justify-content: center;
        }
      }
    `
  ]
})
export class AppComponent implements OnInit {
  constructor(private router: Router) {}

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  ngOnInit() {}

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    this.router.navigate(['/']);
  }
}
