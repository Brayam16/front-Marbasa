import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

export const propertyOperations = ['Venta', 'Renta', 'Renta vacacional', 'Inversión'] as const;
export type PropertyOperation = typeof propertyOperations[number];

export interface PropertyData {
  title: string;
  location: string;
  price: string;
  type: string;
  status: PropertyOperation;
  description: string;
  image?: string;
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  confidentialityAgreement: { folio: string; publicDraftPdfUrl?: string } | null;
}

export interface Property extends PropertyData {
  id: string;
  hasManagedImage?: boolean;
  hasManagedAgreement?: boolean;
}

@Injectable({ providedIn: 'root' })
export class PropertiesService {
  private readonly url = `${environment.apiUrl}/properties`;

  constructor(private http: HttpClient, private auth: AuthService) {}

  list(status?: PropertyOperation) {
    return this.http.get<Property[]>(this.url, { params: status ? { status } : {} }).pipe(
      map(properties => properties.map(property => this.withFiles(property)))
    );
  }

  get(id: string) {
    return this.http.get<Property>(`${this.url}/${encodeURIComponent(id)}`).pipe(map(property => this.withFiles(property)));
  }

  create(property: PropertyData, image?: File, pdf?: File) {
    return this.http.post<Property>(this.url, this.requestBody(property, image, pdf), { headers: this.auth.authorization }).pipe(map(saved => this.withFiles(saved)));
  }

  update(id: string, property: PropertyData, image?: File, pdf?: File) {
    return this.http.put<Property>(`${this.url}/${encodeURIComponent(id)}`, this.requestBody(property, image, pdf), {
      headers: this.auth.authorization
    }).pipe(map(saved => this.withFiles(saved)));
  }

  private requestBody(property: PropertyData, image?: File, pdf?: File): PropertyData | FormData {
    if (!image && !pdf) return property;
    const form = new FormData();
    form.append('property', JSON.stringify({ ...property, publishAgreementPdf: !!pdf }));
    if (image) form.append('imagen', image);
    if (pdf) form.append('convenio', pdf);
    return form;
  }

  private withFiles(property: Property): Property {
    const url = `${this.url}/${encodeURIComponent(property.id)}`;
    const agreement = property.confidentialityAgreement;
    return {
      ...property,
      image: property.hasManagedImage ? `${url}/image` : property.image,
      confidentialityAgreement: property.hasManagedAgreement && agreement
        ? { ...agreement, publicDraftPdfUrl: `${url}/agreement` }
        : agreement
    };
  }

  remove(id: string) {
    return this.http.delete<void>(`${this.url}/${encodeURIComponent(id)}`, { headers: this.auth.authorization });
  }
}
