import { Component } from '@angular/core';

interface VacationProperty {
  id: number;
  title: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  area: number;
  type: string;
  status: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-vacation-rental-page',
  standalone: false,
  templateUrl: './vacation-rental-page.component.html',
  styleUrls: ['./vacation-rental-page.component.css']
})
export class VacationRentalPageComponent {

  properties: VacationProperty[] = [
    {
      id: 201,
      title: 'Villa vacacional en Acapulco Diamante',
      location: 'Acapulco Diamante · Guerrero',
      price: '$8,500 MXN / noche',
      bedrooms: 4,
      bathrooms: 4,
      guests: 10,
      area: 340,
      type: 'Villa',
      status: 'Renta vacacional',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
      description: 'Villa contemporánea con amplios espacios, alberca privada y áreas diseñadas para disfrutar una estancia inolvidable en Acapulco.'
    },
    {
      id: 202,
      title: 'Residencia con alberca en Las Brisas',
      location: 'Las Brisas · Acapulco',
      price: '$12,000 MXN / noche',
      bedrooms: 5,
      bathrooms: 5,
      guests: 12,
      area: 470,
      type: 'Residencia',
      status: 'Renta vacacional',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
      description: 'Residencia privada con alberca, terrazas y espacios sociales ideales para disfrutar Acapulco con familia o amigos.'
    },
    {
      id: 203,
      title: 'Departamento vacacional frente al mar',
      location: 'Playa Diamante · Acapulco',
      price: '$5,200 MXN / noche',
      bedrooms: 3,
      bathrooms: 3,
      guests: 7,
      area: 180,
      type: 'Departamento',
      status: 'Renta vacacional',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85',
      description: 'Departamento con espacios luminosos y acceso a amenidades, ideal para disfrutar unos días cerca del mar.'
    },
    {
      id: 204,
      title: 'Casa vacacional en Barra Vieja',
      location: 'Barra Vieja · Acapulco',
      price: '$6,800 MXN / noche',
      bedrooms: 4,
      bathrooms: 4,
      guests: 9,
      area: 310,
      type: 'Casa',
      status: 'Renta vacacional',
      image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=85',
      description: 'Casa contemporánea con privacidad, áreas exteriores y una atmósfera relajada para disfrutar de una estancia junto al mar.'
    },
    {
      id: 205,
      title: 'Penthouse vacacional en Zona Dorada',
      location: 'Zona Dorada · Acapulco',
      price: '$7,500 MXN / noche',
      bedrooms: 3,
      bathrooms: 3,
      guests: 6,
      area: 220,
      type: 'Penthouse',
      status: 'Renta vacacional',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
      description: 'Penthouse con espacios modernos, terraza y una ubicación estratégica para disfrutar restaurantes, playa y vida nocturna.'
    },
    {
      id: 206,
      title: 'Villa premium en Brisas del Marqués',
      location: 'Brisas del Marqués · Acapulco',
      price: '$14,500 MXN / noche',
      bedrooms: 6,
      bathrooms: 6,
      guests: 14,
      area: 520,
      type: 'Villa',
      status: 'Renta vacacional',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85',
      description: 'Villa premium con amplios espacios, alberca y zonas sociales pensadas para grupos que buscan privacidad y confort.'
    }
  ];

}