import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { PropertiesService, Property } from '../../core/properties.service';

@Component({
  selector: 'app-property-detail-page',
  templateUrl: './property-detail-page.component.html',
  styleUrls: ['./property-detail-page.component.css']
})
export class PropertyDetailPageComponent {
  readonly state = this.route.paramMap.pipe(
    switchMap(params => this.catalog.get(params.get('id') ?? '').pipe(
      map(property => ({ property, message: '' })),
      startWith({ property: null, message: 'Cargando propiedad…' }),
      catchError(error => of({
        property: null,
        message: error.status === 404 ? 'Propiedad no disponible' : 'No se pudo cargar la propiedad'
      }))
    ))
  );

  constructor(private route: ActivatedRoute, private catalog: PropertiesService) {}

  confidentialityRequestUrl(property: Property): string {
    const reference = property.confidentialityAgreement?.folio || property.id;
    const subject = encodeURIComponent(`Solicitud de convenio de confidencialidad — ${reference}`);
    const body = encodeURIComponent(
      `Hola, VALTOR. Solicito el convenio de confidencialidad de la propiedad ${property.title} (referencia: ${reference}).`
    );
    return `mailto:contacto@valtorgroup.com?subject=${subject}&body=${body}`;
  }
}
