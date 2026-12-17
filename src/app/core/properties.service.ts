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
}

@Injectable({ providedIn: 'root' })
export class PropertiesService {
  private readonly url = `${environment.apiUrl}/properties`;

  constructor(private http: HttpClient, private auth: AuthService) {}

  list(status?: PropertyOperation) {
    return this.http.get<Property[]>(this.url, { params: status ? { status } : {} }).pipe(
      map(properties => properties.map(property => this.withImage(property)))
    );
  }

  get(id: string) {
    return this.http.get<Property>(`${this.url}/${encodeURIComponent(id)}`).pipe(map(property => this.withImage(property)));
  }

  create(property: PropertyData, image?: File) {
    return this.http.post<Property>(this.url, this.requestBody(property, image), { headers: this.auth.authorization }).pipe(map(saved => this.withImage(saved)));
  }

  update(id: string, property: PropertyData, image?: File) {
    return this.http.put<Property>(`${this.url}/${encodeURIComponent(id)}`, this.requestBody(property, image), {
      headers: this.auth.authorization
    }).pipe(map(saved => this.withImage(saved)));
  }

  private requestBody(property: PropertyData, image?: File): PropertyData | FormData {
    if (!image) return property;
    const form = new FormData();
    form.append('property', JSON.stringify(property));
    form.append('imagen', image);
    return form;
  }

  private withImage(property: Property): Property {
    if (!property.hasManagedImage) return property;
    return { ...property, image: `${this.url}/${encodeURIComponent(property.id)}/image` };
  }

  remove(id: string) {
    return this.http.delete<void>(`${this.url}/${encodeURIComponent(id)}`, { headers: this.auth.authorization });
  }
}
