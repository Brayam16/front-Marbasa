import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { propertyOperations } from '../../core/properties.service';

@Component({
  selector: 'app-property-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (ngSubmit)="search()" role="search">
      <label>Operación
        <select name="operation" [(ngModel)]="operation">
          <option value="">Todas</option>
          <option *ngFor="let op of operations" [value]="op">{{ op }}</option>
        </select>
      </label>
      <label>Ubicación o inmueble
        <input type="search" name="query" [(ngModel)]="query" placeholder="Ciudad, colonia o tipo de propiedad">
      </label>
      <button type="submit">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
        </svg> Buscar
      </button>
    </form>
  `,
  styleUrls: ['./property-search.component.css']
})
export class PropertySearchComponent {
  @Input() operation = '';
  @Input() query = '';
  readonly operations = propertyOperations.filter(op => op !== 'Renta vacacional');

  constructor(private router: Router) {}

  search() {
    this.router.navigate(['/propiedades'], {
      queryParams: { operacion: this.operation || null, q: this.query.trim() || null }
    });
  }
}
