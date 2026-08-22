import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { CoreModule } from './core/core.module';

/* =========================================================
   PÁGINAS PRINCIPALES
========================================================= */

import { HomePageComponent } from './pages/home-page/home-page.component';
import { AboutPageComponent } from './pages/about-page/about-page.component';
import { PropertiesPageComponent } from './pages/properties-page/properties-page.component';
import { ContactPageComponent } from './pages/contact-page/contact-page.component';

/* =========================================================
   AUTENTICACIÓN / PANEL
========================================================= */

import { LoginPageComponent } from './pages/login-page/login-page.component';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
import { WelcomePageComponent } from './pages/welcome-page/welcome-page.component';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';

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


@NgModule({

  /* =======================================================
     COMPONENTES
  ======================================================== */

  declarations: [

    AppComponent,

    /* Páginas generales */

    HomePageComponent,

    AboutPageComponent,

    PropertiesPageComponent,

    ContactPageComponent,


    /* Autenticación */

    LoginPageComponent,

    RegisterPageComponent,

    WelcomePageComponent,

    DashboardPageComponent,


    /* Propiedades */

    PropertyDetailPageComponent,

    BuyPageComponent,

    RentPageComponent,

    VacationRentalPageComponent,


    /* Servicios MARBASA */

    SellPropertyPageComponent,

    InvestPageComponent,

    ServicesPageComponent

  ],


  /* =======================================================
     MÓDULOS
  ======================================================== */

  imports: [

    BrowserModule,

    FormsModule,

    HttpClientModule,

    AppRoutingModule,

    CoreModule

  ],


  /* =======================================================
     PROVIDERS
  ======================================================== */

  providers: [],


  /* =======================================================
     BOOTSTRAP
  ======================================================== */

  bootstrap: [
    AppComponent
  ]

})

export class AppModule {}