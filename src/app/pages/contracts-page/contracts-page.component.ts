import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contracts-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="valtor-intro">
      <div class="valtor-container">
        <h1>Contratos de confidencialidad</h1>
        <p>Consulta el convenio marco de VALTOR y solicita el documento correspondiente desde la ficha de cada propiedad.</p>
      </div>
    </section>
    <section class="valtor-container valtor-section" aria-labelledby="agreement-heading">
      <h2 id="agreement-heading">Convenio marco</h2>
      <p>Modelo en blanco del convenio de confidencialidad, no circunvención y reconocimiento de intermediarios inmobiliarios.</p>
      <div class="valtor-links">
        <a class="valtor-cta" href="assets/contratos/convenio-marco.pdf" download>Descargar modelo (PDF)</a>
        <a routerLink="/propiedades">Ir al catálogo de propiedades</a>
      </div>
    </section>
  `
})
export class ContractsPageComponent {}
