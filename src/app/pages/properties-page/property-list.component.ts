import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { PropertiesService, Property, PropertyOperation } from '../../core/properties.service';

function normalize(value: string) {
  return value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

interface ListState {
  properties: Property[];
  message?: string;
}

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrls: ['./property-list.component.css'],
  template: `
    <ng-container *ngIf="state | async as result">
      <p *ngIf="result.message" role="status">{{ result.message }}</p>
      <ng-container *ngIf="result.properties.length">
        <p aria-live="polite">{{ result.properties.length }} {{ result.properties.length === 1 ? 'propiedad' : 'propiedades' }}</p>
        <div class="inventory">
          <a *ngFor="let property of result.properties" [routerLink]="['/propiedades', property.id]">
            <div class="cover">
              <img *ngIf="property.image; else noImage" [src]="property.image" alt="" loading="lazy">
              <ng-template #noImage>Fotografía pendiente</ng-template>
              <span>{{ property.status }}</span>
            </div>
            <p>{{ property.location }}</p>
            <h2>{{ property.title }}</h2>
            <strong>{{ property.price }}</strong>
            <div class="specs">
              <span *ngIf="property.area != null">{{ property.area }} m²</span>
              <span *ngIf="property.bedrooms != null">{{ property.bedrooms }} rec.</span>
              <span *ngIf="property.bathrooms != null">{{ property.bathrooms }} baños</span>
              <span class="view">Ver ficha ↗</span>
            </div>
          </a>
        </div>
      </ng-container>
    </ng-container>
  `
})
export class PropertyListComponent implements OnChanges {
  @Input() status?: PropertyOperation;
  @Input() query = '';
  state?: Observable<ListState>;

  constructor(private catalog: PropertiesService) {}

  ngOnChanges(): void {
    const terms = normalize(this.query).split(/\s+/);
    this.state = this.catalog.list(this.status).pipe(
      map(properties => properties.filter(property => {
        const text = normalize([property.location, property.title, property.type].join(' '));
        return terms.every(term => text.includes(term));
      })),
      map(properties => ({ properties, message: properties.length ? undefined : (this.query || this.status ? 'No encontramos coincidencias. Prueba otra ubicación u operación.' : 'Aún no hay publicaciones disponibles.') })),
      startWith({ properties: [], message: 'Cargando propiedades…' }),
      catchError(() => of({ properties: [], message: 'El catálogo no está disponible en este momento.' }))
    );
  }
}
