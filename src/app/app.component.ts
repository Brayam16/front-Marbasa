import {
  Component,
  HostListener,
  OnInit
} from '@angular/core';

import { Router } from '@angular/router';


@Component({
  selector: 'app-root',

  standalone: false,

  template: `
    <div class="page-shell">

      <!-- =========================================================
           HEADER / NAVBAR
      ========================================================== -->

      <header
        class="site-header"
        [class.scrolled]="isScrolled"
      >

        <div class="header-container">

          <!-- =====================================================
               LOGO
          ====================================================== -->

          <a
            routerLink="/"
            class="brand"
            aria-label="Ir al inicio"
            (click)="closeMenu()"
          >

            <div class="brand-logo-wrapper">

              <img
                src="assets/images/marbasa-logo.png"
                alt="MARBASA Grupo Inmobiliario"
                class="brand-logo"
              />

            </div>

          </a>


          <!-- =====================================================
               NAVEGACIÓN
          ====================================================== -->

          <nav
            class="nav-links"
            [class.open]="menuOpen"
          >

            <!-- INICIO -->

            <a
              routerLink="/"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: true }"
              (click)="closeMenu()"
            >
              Inicio
            </a>


            <!-- COMPRAR -->

            <a
              routerLink="/comprar"
              routerLinkActive="active"
              (click)="closeMenu()"
            >
              Comprar
            </a>


            <!-- RENTAR -->

            <a
              routerLink="/rentar"
              routerLinkActive="active"
              (click)="closeMenu()"
            >
              Rentar
            </a>


            <!-- RENTA VACACIONAL -->

            <a
              routerLink="/renta-vacacional"
              routerLinkActive="active"
              (click)="closeMenu()"
            >
              Renta vacacional
            </a>


            <!-- VENDER -->

            <a
              routerLink="/vender"
              routerLinkActive="active"
              (click)="closeMenu()"
            >
              Vender
            </a>


            <!-- INVERTIR -->

            <a
              routerLink="/invertir"
              routerLinkActive="active"
              (click)="closeMenu()"
            >
              Invertir
            </a>


            <!-- SERVICIOS -->

            <a
              routerLink="/servicios"
              routerLinkActive="active"
              (click)="closeMenu()"
            >
              Servicios
            </a>


            <!-- NOSOTROS -->

            <a
              routerLink="/nosotros"
              routerLinkActive="active"
              (click)="closeMenu()"
            >
              Nosotros
            </a>


            <!-- CONTACTO -->

            <a
              routerLink="/contacto"
              routerLinkActive="active"
              (click)="closeMenu()"
            >
              Contacto
            </a>


            <!-- =================================================
                 USUARIO LOGUEADO
            ================================================== -->

            <div
              class="user-navigation"
              *ngIf="isLoggedIn"
            >

              <a
                routerLink="/welcome"
                routerLinkActive="active"
                (click)="closeMenu()"
              >
                Perfil
              </a>


              <a
                routerLink="/dashboard"
                routerLinkActive="active"
                (click)="closeMenu()"
              >
                Dashboard
              </a>

            </div>


            <!-- LOGIN -->

            <a
              *ngIf="!isLoggedIn"
              routerLink="/login"
              routerLinkActive="active"
              class="login-link"
              (click)="closeMenu()"
            >
              Acceso
            </a>


            <!-- LOGOUT -->

            <button
              *ngIf="isLoggedIn"
              class="logout-button"
              type="button"
              (click)="logout()"
            >
              Cerrar sesión
            </button>


            <!-- CTA SOLO MOBILE -->

            <a
              routerLink="/contacto"
              class="mobile-advisor-button"
              (click)="closeMenu()"
            >
              Hablar con un asesor
            </a>

          </nav>


          <!-- =====================================================
               ACCIONES DERECHA
          ====================================================== -->

          <div class="header-actions">

            <!-- CTA DESKTOP -->

            <a
              routerLink="/contacto"
              class="advisor-button"
            >
              Hablar con un asesor
            </a>


            <!-- MENU MOBILE -->

            <button
              type="button"
              class="menu-button"
              [class.active]="menuOpen"
              (click)="toggleMenu()"
              [attr.aria-expanded]="menuOpen"
              aria-label="Abrir menú"
            >

              <span></span>
              <span></span>
              <span></span>

            </button>

          </div>

        </div>

      </header>


      <!-- =========================================================
           CONTENIDO
      ========================================================== -->

      <main class="site-main">

        <router-outlet></router-outlet>

      </main>


      <!-- =========================================================
           FOOTER
      ========================================================== -->

      <footer class="site-footer">

        <div class="footer-container">

          <!-- =====================================================
               FOOTER PRINCIPAL
          ====================================================== -->

          <div class="footer-main">

            <!-- MARCA -->

            <div class="footer-brand">

              <a routerLink="/">

                <img
                  src="assets/images/marbasa-logo.png"
                  alt="MARBASA Grupo Inmobiliario"
                  class="footer-logo"
                />

              </a>

              <p>
                Transformamos propiedades en experiencias,
                patrimonio y oportunidades inmobiliarias.
              </p>

              <span class="footer-location">
                Acapulco · México
              </span>

            </div>


            <!-- =================================================
                 PROPIEDADES
            ================================================== -->

            <div class="footer-column">

              <span class="footer-title">
                Propiedades
              </span>

              <a routerLink="/comprar">
                Comprar
              </a>

              <a routerLink="/rentar">
                Rentar
              </a>

              <a routerLink="/renta-vacacional">
                Renta vacacional
              </a>

              <a routerLink="/propiedades">
                Ver todas
              </a>

            </div>


            <!-- =================================================
                 MARBASA
            ================================================== -->

            <div class="footer-column">

              <span class="footer-title">
                MARBASA
              </span>

              <a routerLink="/nosotros">
                Nosotros
              </a>

              <a routerLink="/servicios">
                Servicios
              </a>

              <a routerLink="/vender">
                Vender mi propiedad
              </a>

              <a routerLink="/invertir">
                Invertir
              </a>

            </div>


            <!-- =================================================
                 CONTACTO
            ================================================== -->

            <div class="footer-column">

              <span class="footer-title">
                Contacto
              </span>

              <a routerLink="/contacto">
                Hablar con un asesor
              </a>

              <a routerLink="/contacto">
                Solicitar información
              </a>

              <span>
                Acapulco, México
              </span>

              <span>
                Grupo Inmobiliario
              </span>

            </div>

          </div>


          <!-- =====================================================
               FOOTER BOTTOM
          ====================================================== -->

          <div class="footer-bottom">

            <p>
              © 2026 MARBASA Grupo Inmobiliario.
              Todos los derechos reservados.
            </p>


            <div class="footer-legal">

              <a href="#">
                Aviso de privacidad
              </a>

              <a href="#">
                Términos y condiciones
              </a>

            </div>

          </div>

        </div>

      </footer>

    </div>
  `,

  styles: [
    `

      /* =========================================================
         MARBASA
         VERDE OSCURO + ORO CHAMPÁN + BLANCO
      ========================================================== */

      :host {
        display: block;

        --green: #07382f;
        --green-dark: #022b24;
        --green-deep: #011f1a;
        --green-soft: #0d493e;

        --gold: #d2aa63;
        --gold-light: #e5c989;
        --gold-dark: #ad8647;

        --white: #ffffff;
        --cream: #f5f1e9;

        --text: #162c27;
        --muted: #72807b;

        font-family:
          Arial,
          Helvetica,
          sans-serif;
      }


      * {
        box-sizing: border-box;
      }


      /* =========================================================
         PAGE
      ========================================================== */

      .page-shell {
        min-height: 100vh;

        display: flex;
        flex-direction: column;

        background: #ffffff;
      }


      /* =========================================================
         HEADER
      ========================================================== */

      .site-header {
        position: fixed;

        top: 0;
        left: 0;
        right: 0;

        z-index: 1000;

        width: 100%;

        background:
          rgba(2, 43, 36, 0.97);

        border-bottom:
          1px solid rgba(210, 170, 99, 0.15);

        transition:
          background 300ms ease,
          box-shadow 300ms ease,
          backdrop-filter 300ms ease;
      }


      .site-header.scrolled {
        background:
          rgba(2, 43, 36, 0.985);

        backdrop-filter: blur(18px);

        box-shadow:
          0 10px 35px rgba(0, 0, 0, 0.14);
      }


      /* =========================================================
         HEADER CONTAINER
      ========================================================== */

      .header-container {
        width:
          min(
            1480px,
            calc(100% - 50px)
          );

        min-height: 88px;

        margin: 0 auto;

        display: flex;
        align-items: center;
        justify-content: space-between;

        gap: 20px;
      }


      /* =========================================================
         LOGO
      ========================================================== */

      .brand {
        display: flex;
        align-items: center;

        flex-shrink: 0;

        text-decoration: none;
      }


      .brand-logo-wrapper {
        display: flex;
        align-items: center;
      }


      .brand-logo {
        width: 150px;

        max-height: 68px;

        object-fit: contain;

        display: block;
      }


      /* =========================================================
         NAV
      ========================================================== */

      .nav-links {
        display: flex;
        align-items: center;
        justify-content: center;

        gap: 1px;

        flex: 1;
      }


      .nav-links > a,
      .user-navigation a {
        position: relative;

        padding: 12px 7px;

        color:
          rgba(255, 255, 255, 0.82);

        text-decoration: none;

        font-size: 0.67rem;
        font-weight: 600;

        letter-spacing: 0.045em;

        text-transform: uppercase;

        white-space: nowrap;

        transition:
          color 200ms ease;
      }


      /* LÍNEA DORADA */

      .nav-links > a::after,
      .user-navigation a::after {
        content: '';

        position: absolute;

        left: 7px;
        right: 7px;

        bottom: 4px;

        height: 1px;

        background: var(--gold);

        transform: scaleX(0);

        transform-origin: left;

        transition:
          transform 250ms ease;
      }


      .nav-links > a:hover,
      .nav-links > a.active,
      .user-navigation a:hover,
      .user-navigation a.active {
        color: var(--gold-light);
      }


      .nav-links > a:hover::after,
      .nav-links > a.active::after,
      .user-navigation a:hover::after,
      .user-navigation a.active::after {
        transform: scaleX(1);
      }


      /* =========================================================
         USUARIO
      ========================================================== */

      .user-navigation {
        display: flex;
        align-items: center;
      }


      .login-link {
        color:
          var(--gold) !important;
      }


      .logout-button {
        margin-left: 5px;

        padding:
          10px 12px;

        border:
          1px solid rgba(210, 170, 99, 0.55);

        background:
          transparent;

        color:
          var(--gold-light);

        cursor: pointer;

        font-size: 0.64rem;

        font-weight: 700;

        letter-spacing: 0.05em;

        text-transform: uppercase;

        transition:
          all 200ms ease;
      }


      .logout-button:hover {
        background:
          var(--gold);

        color:
          var(--green-dark);
      }


      /* =========================================================
         HEADER ACTIONS
      ========================================================== */

      .header-actions {
        display: flex;

        align-items: center;

        gap: 15px;

        flex-shrink: 0;
      }


      /* =========================================================
         BOTÓN ASESOR
      ========================================================== */

      .advisor-button {
        min-height: 44px;

        padding:
          0 17px;

        display:
          inline-flex;

        align-items:
          center;

        justify-content:
          center;

        background:
          var(--gold);

        color:
          var(--green-dark);

        text-decoration:
          none;

        font-size:
          0.67rem;

        font-weight:
          700;

        letter-spacing:
          0.07em;

        text-transform:
          uppercase;

        border:
          1px solid var(--gold);

        transition:
          all 250ms ease;
      }


      .advisor-button:hover {
        background:
          var(--gold-light);

        border-color:
          var(--gold-light);

        transform:
          translateY(-1px);
      }


      /* =========================================================
         MENU MOBILE
      ========================================================== */

      .menu-button {
        width: 46px;
        height: 46px;

        display: none;

        position: relative;

        align-items: center;
        justify-content: center;

        border: 0;

        background: transparent;

        cursor: pointer;
      }


      .menu-button span {
        position: absolute;

        width: 25px;
        height: 1px;

        background:
          var(--gold);

        transition:
          250ms ease;
      }


      .menu-button span:nth-child(1) {
        transform:
          translateY(-7px);
      }


      .menu-button span:nth-child(3) {
        transform:
          translateY(7px);
      }


      .menu-button.active span:nth-child(1) {
        transform:
          rotate(45deg);
      }


      .menu-button.active span:nth-child(2) {
        opacity: 0;
      }


      .menu-button.active span:nth-child(3) {
        transform:
          rotate(-45deg);
      }


      .mobile-advisor-button {
        display: none;
      }


      /* =========================================================
         MAIN
      ========================================================== */

      .site-main {
        flex: 1;

        width: 100%;
      }


      /* =========================================================
         FOOTER
      ========================================================== */

      .site-footer {
        background:
          var(--green-deep);

        color:
          rgba(255, 255, 255, 0.7);

        border-top:
          1px solid rgba(210, 170, 99, 0.18);
      }


      .footer-container {
        width:
          min(
            1280px,
            calc(100% - 80px)
          );

        margin:
          0 auto;

        padding:
          80px 0 25px;
      }


      /* =========================================================
         FOOTER GRID
      ========================================================== */

      .footer-main {
        display:
          grid;

        grid-template-columns:
          1.5fr
          0.7fr
          0.7fr
          0.8fr;

        gap:
          60px;

        padding-bottom:
          65px;
      }


      /* =========================================================
         FOOTER LOGO
      ========================================================== */

      .footer-logo {
        width:
          180px;

        max-width:
          100%;

        object-fit:
          contain;

        display:
          block;
      }


      .footer-brand > a {
        display: inline-block;
      }


      .footer-brand p {
        max-width:
          360px;

        margin:
          25px 0 15px;

        color:
          rgba(255, 255, 255, 0.57);

        font-size:
          0.9rem;

        line-height:
          1.85;
      }


      .footer-location {
        color:
          var(--gold);

        font-family:
          Georgia,
          'Times New Roman',
          serif;

        font-size:
          0.9rem;

        letter-spacing:
          0.07em;
      }


      /* =========================================================
         FOOTER COLUMNAS
      ========================================================== */

      .footer-column {
        display:
          flex;

        flex-direction:
          column;

        align-items:
          flex-start;

        gap:
          15px;
      }


      .footer-title {
        margin-bottom:
          9px;

        color:
          var(--gold);

        font-size:
          0.68rem;

        font-weight:
          700;

        letter-spacing:
          0.16em;

        text-transform:
          uppercase;
      }


      .footer-column a,
      .footer-column span:not(.footer-title) {
        color:
          rgba(255, 255, 255, 0.64);

        text-decoration:
          none;

        font-size:
          0.88rem;

        line-height: 1.5;

        transition:
          color 200ms ease;
      }


      .footer-column a:hover {
        color:
          var(--gold-light);
      }


      /* =========================================================
         FOOTER BOTTOM
      ========================================================== */

      .footer-bottom {
        display:
          flex;

        justify-content:
          space-between;

        align-items:
          center;

        gap:
          30px;

        padding-top:
          25px;

        border-top:
          1px solid rgba(255, 255, 255, 0.1);
      }


      .footer-bottom p {
        margin:
          0;

        font-size:
          0.75rem;

        color:
          rgba(255, 255, 255, 0.42);
      }


      .footer-legal {
        display:
          flex;

        gap:
          25px;
      }


      .footer-legal a {
        color:
          rgba(255, 255, 255, 0.42);

        text-decoration:
          none;

        font-size:
          0.75rem;

        transition:
          color 200ms ease;
      }


      .footer-legal a:hover {
        color:
          var(--gold);
      }


      /* =========================================================
         RESPONSIVE DESKTOP MEDIANO
      ========================================================== */

      @media (max-width: 1350px) {

        .header-container {
          width:
            min(
              100% - 35px,
              1480px
            );
        }


        .nav-links > a,
        .user-navigation a {
          padding:
            12px 5px;

          font-size:
            0.62rem;
        }


        .advisor-button {
          padding:
            0 13px;

          font-size:
            0.61rem;
        }


        .brand-logo {
          width:
            135px;
        }

      }


      /* =========================================================
         TABLET / MENU MOBILE
      ========================================================== */

      @media (max-width: 1150px) {

        .header-container {
          width:
            min(
              100% - 40px,
              1440px
            );
        }


        .nav-links {
          position:
            fixed;

          top:
            88px;

          left:
            0;

          right:
            0;

          height:
            calc(100vh - 88px);

          padding:
            35px 30px 60px;

          display:
            flex;

          flex-direction:
            column;

          align-items:
            flex-start;

          justify-content:
            flex-start;

          gap:
            0;

          background:
            rgba(1, 31, 26, 0.995);

          transform:
            translateX(100%);

          opacity:
            0;

          visibility:
            hidden;

          overflow-y:
            auto;

          transition:
            transform 300ms ease,
            opacity 300ms ease,
            visibility 300ms ease;
        }


        .nav-links.open {
          transform:
            translateX(0);

          opacity:
            1;

          visibility:
            visible;
        }


        .nav-links > a,
        .user-navigation a {
          width:
            100%;

          padding:
            15px 0;

          color:
            #ffffff;

          font-family:
            Georgia,
            'Times New Roman',
            serif;

          font-size:
            clamp(
              1.35rem,
              4vw,
              1.85rem
            );

          font-weight:
            400;

          letter-spacing:
            normal;

          text-transform:
            none;

          border-bottom:
            1px solid rgba(255, 255, 255, 0.08);
        }


        .nav-links > a::after,
        .user-navigation a::after {
          display:
            none;
        }


        .user-navigation {
          width:
            100%;

          flex-direction:
            column;

          align-items:
            flex-start;
        }


        .logout-button {
          width:
            100%;

          margin:
            25px 0 0;

          min-height:
            52px;
        }


        .menu-button {
          display:
            flex;
        }


        .advisor-button {
          display:
            none;
        }


        .mobile-advisor-button {
          display:
            inline-flex !important;

          width:
            100% !important;

          min-height:
            54px;

          margin-top:
            25px;

          align-items:
            center;

          justify-content:
            center;

          background:
            var(--gold);

          color:
            var(--green-dark) !important;

          border:
            0 !important;

          font-family:
            Arial,
            Helvetica,
            sans-serif !important;

          font-size:
            0.75rem !important;

          font-weight:
            700 !important;

          letter-spacing:
            0.08em !important;

          text-transform:
            uppercase !important;
        }


        .footer-main {
          grid-template-columns:
            repeat(2, 1fr);
        }

      }


      /* =========================================================
         MOBILE
      ========================================================== */

      @media (max-width: 700px) {

        .header-container {
          width:
            calc(100% - 30px);

          min-height:
            78px;
        }


        .brand-logo {
          width:
            125px;

          max-height:
            60px;
        }


        .nav-links {
          top:
            78px;

          height:
            calc(100vh - 78px);

          padding:
            25px 22px 50px;
        }


        .nav-links > a,
        .user-navigation a {
          font-size:
            1.35rem;

          padding:
            13px 0;
        }


        .footer-container {
          width:
            calc(100% - 30px);

          padding:
            60px 0 25px;
        }


        .footer-main {
          grid-template-columns:
            1fr;

          gap:
            40px;

          padding-bottom:
            45px;
        }


        .footer-bottom {
          flex-direction:
            column;

          align-items:
            flex-start;
        }


        .footer-legal {
          flex-direction:
            column;

          gap:
            10px;
        }

      }


      /* =========================================================
         MOBILE PEQUEÑO
      ========================================================== */

      @media (max-width: 420px) {

        .brand-logo {
          width:
            115px;
        }


        .header-container {
          width:
            calc(100% - 24px);
        }


        .menu-button {
          width:
            42px;

          height:
            42px;
        }

      }


      /* =========================================================
         ACCESIBILIDAD
      ========================================================== */

      @media (prefers-reduced-motion: reduce) {

        *,
        *::before,
        *::after {
          animation-duration:
            0.01ms !important;

          animation-iteration-count:
            1 !important;

          transition-duration:
            0.01ms !important;

          scroll-behavior:
            auto !important;
        }

      }

    `
  ]
})


export class AppComponent implements OnInit {

  /* =========================================================
     ESTADO
  ========================================================== */

  menuOpen = false;

  isScrolled = false;


  /* =========================================================
     CONSTRUCTOR
  ========================================================== */

  constructor(
    private router: Router
  ) {}


  /* =========================================================
     LOGIN
  ========================================================== */

  get isLoggedIn(): boolean {

    return !!localStorage.getItem('token');

  }


  /* =========================================================
     INIT
  ========================================================== */

  ngOnInit(): void {

    this.checkScroll();

  }


  /* =========================================================
     SCROLL
  ========================================================== */

  @HostListener('window:scroll')
  onWindowScroll(): void {

    this.checkScroll();

  }


  private checkScroll(): void {

    this.isScrolled =
      window.scrollY > 20;

  }


  /* =========================================================
     MENU
  ========================================================== */

  toggleMenu(): void {

    this.menuOpen =
      !this.menuOpen;


    if (this.menuOpen) {

      document.body.style.overflow =
        'hidden';

    } else {

      document.body.style.overflow =
        '';

    }

  }


  closeMenu(): void {

    this.menuOpen =
      false;

    document.body.style.overflow =
      '';

  }


  /* =========================================================
     LOGOUT
  ========================================================== */

  logout(): void {

    localStorage.removeItem('token');

    localStorage.removeItem('userName');

    this.closeMenu();

    this.router.navigate(['/']);

  }

}