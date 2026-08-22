import { Component } from '@angular/core';

interface RentalProperty {
  id: number;
  title: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: string;
  status: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-rent-page',
  standalone: false,
  templateUrl: './rent-page.component.html',
  styleUrls: ['./rent-page.component.css']
})
export class RentPageComponent {

  properties: RentalProperty[] = [
    {
      id: 101,
      title: 'Departamento frente al mar en Acapulco Diamante',
      location: 'Acapulco Diamante · Guerrero',
      price: '$38,000 MXN / mes',
      bedrooms: 3,
      bathrooms: 3,
      area: 185,
      type: 'Departamento',
      status: 'Renta',
      image: 'https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1200&q=85',
      description: 'Departamento amueblado con espacios amplios, acabados contemporáneos y acceso a amenidades en una de las zonas más exclusivas de Acapulco.'
    },
    {
      id: 102,
      title: 'Villa privada en Las Brisas',
      location: 'Las Brisas · Acapulco',
      price: '$75,000 MXN / mes',
      bedrooms: 5,
      bathrooms: 5,
      area: 420,
      type: 'Villa',
      status: 'Renta',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
      description: 'Villa privada con alberca, terrazas y espacios pensados para disfrutar privacidad, confort y vistas privilegiadas.'
    },
    {
      id: 103,
      title: 'Departamento moderno en Costa Azul',
      location: 'Costa Azul · Acapulco',
      price: '$24,500 MXN / mes',
      bedrooms: 2,
      bathrooms: 2,
      area: 130,
      type: 'Departamento',
      status: 'Renta',
      image: 'https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1200&q=85',
      description: 'Departamento funcional y moderno, ideal para quienes buscan una ubicación céntrica y un estilo de vida cómodo.'
    },
    {
      id: 104,
      title: 'Casa residencial en Brisas del Marqués',
      location: 'Brisas del Marqués · Acapulco',
      price: '$52,000 MXN / mes',
      bedrooms: 4,
      bathrooms: 4,
      area: 300,
      type: 'Casa',
      status: 'Renta',
      image: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=85',
      description: 'Residencia con amplios espacios interiores, áreas exteriores y excelente privacidad en una zona residencial privilegiada.'
    },
    {
      id: 105,
      title: 'Penthouse en Zona Dorada',
      location: 'Zona Dorada · Acapulco',
      price: '$45,000 MXN / mes',
      bedrooms: 3,
      bathrooms: 3,
      area: 210,
      type: 'Penthouse',
      status: 'Renta',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
      description: 'Penthouse con espacios abiertos, iluminación natural y ubicación estratégica cerca de servicios, restaurantes y playa.'
    },
    {
      id: 106,
      title: 'Villa contemporánea en Barra Vieja',
      location: 'Barra Vieja · Acapulco',
      price: '$68,000 MXN / mes',
      bedrooms: 4,
      bathrooms: 4,
      area: 360,
      type: 'Villa',
      status: 'Renta',
      image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=85',
      description: 'Villa de estilo contemporáneo con privacidad, terraza, áreas exteriores y una atmósfera ideal para vivir Acapulco.'
    }
  ];

}