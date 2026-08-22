import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/* =========================================================
   PÁGINAS GENERALES
========================================================= */

import { HomePageComponent }
  from './pages/home-page/home-page.component';

import { AboutPageComponent }
  from './pages/about-page/about-page.component';

import { PropertiesPageComponent }
  from './pages/properties-page/properties-page.component';

import { ContactPageComponent }
  from './pages/contact-page/contact-page.component';


/* =========================================================
   AUTENTICACIÓN / PANEL
========================================================= */

import { LoginPageComponent }
  from './pages/login-page/login-page.component';

import { RegisterPageComponent }
  from './pages/register-page/register-page.component';

import { WelcomePageComponent }
  from './pages/welcome-page/welcome-page.component';

import { DashboardPageComponent }
  from './pages/dashboard-page/dashboard-page.component';


/* =========================================================
   PROPIEDADES
========================================================= */

import { PropertyDetailPageComponent }
  from './pages/property-detail-page/property-detail-page.component';

import { BuyPageComponent }
  from './pages/buy-page/buy-page.component';

import { RentPageComponent }
  from './pages/rent-page/rent-page.component';

import { VacationRentalPageComponent }
  from './pages/vacation-rental-page/vacation-rental-page.component';


/* =========================================================
   MARBASA
========================================================= */

import { SellPropertyPageComponent }
  from './pages/sell-property-page/sell-property-page.component';

import { InvestPageComponent }
  from './pages/invest-page/invest-page.component';

import { ServicesPageComponent }
  from './pages/services-page/services-page.component';


/* =========================================================
   RUTAS
========================================================= */

const routes: Routes = [

  /* =======================================================
     INICIO
  ======================================================== */

  {
    path: '',
    component: HomePageComponent,
    pathMatch: 'full'
  },


  /* =======================================================
     PROPIEDADES
  ======================================================== */

  {
    path: 'propiedades',
    component: PropertiesPageComponent
  },

  {
    path: 'propiedades/:id',
    component: PropertyDetailPageComponent
  },


  /* =======================================================
     COMPRAR
  ======================================================== */

  {
    path: 'comprar',
    component: BuyPageComponent
  },


  /* =======================================================
     RENTAR
  ======================================================== */

  {
    path: 'rentar',
    component: RentPageComponent
  },


  /* =======================================================
     RENTA VACACIONAL
  ======================================================== */

  {
    path: 'renta-vacacional',
    component: VacationRentalPageComponent
  },


  /* =======================================================
     VENDER PROPIEDAD
  ======================================================== */

  {
    path: 'vender',
    component: SellPropertyPageComponent
  },


  /* =======================================================
     INVERTIR
  ======================================================== */

  {
    path: 'invertir',
    component: InvestPageComponent
  },


  /* =======================================================
     SERVICIOS
  ======================================================== */

  {
    path: 'servicios',
    component: ServicesPageComponent
  },


  /* =======================================================
     NOSOTROS
  ======================================================== */

  {
    path: 'nosotros',
    component: AboutPageComponent
  },


  /* =======================================================
     CONTACTO
  ======================================================== */

  {
    path: 'contacto',
    component: ContactPageComponent
  },


  /* =======================================================
     AUTENTICACIÓN
  ======================================================== */

  {
    path: 'login',
    component: LoginPageComponent
  },

  {
    path: 'registro',
    component: RegisterPageComponent
  },

  {
    path: 'register',
    redirectTo: 'registro',
    pathMatch: 'full'
  },


  /* =======================================================
     USUARIO
  ======================================================== */

  {
    path: 'welcome',
    component: WelcomePageComponent
  },

  {
    path: 'dashboard',
    component: DashboardPageComponent
  },


  /* =======================================================
     RUTA NO ENCONTRADA
  ======================================================== */

  {
    path: '**',
    redirectTo: ''
  }

];


/* =========================================================
   ROUTING MODULE
========================================================= */

@NgModule({

  imports: [
    RouterModule.forRoot(
      routes,
      {
        scrollPositionRestoration: 'top'
      }
    )
  ],

  exports: [
    RouterModule
  ]

})

export class AppRoutingModule {}