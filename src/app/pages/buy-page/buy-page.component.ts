import { Component } from '@angular/core';

interface Property {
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
  selector: 'app-buy-page',
  templateUrl: './buy-page.component.html',
  styleUrls: ['./buy-page.component.css']
})
export class BuyPageComponent {


properties: Property[] = [
  {
    id: 1,
    title: 'Residencia contemporánea en Punta Diamante',
    location: 'Punta Diamante · Acapulco',
    price: '$8,900,000 MXN',
    bedrooms: 4,
    bathrooms: 4,
    area: 320,
    type: 'Residencia',
    status: 'Venta',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    description: 'Residencia contemporánea con espacios amplios, acabados premium y excelente ubicación cerca de la zona Diamante.'
  },
  {
    id: 2,
    title: 'Villa con alberca en Las Brisas',
    location: 'Las Brisas · Acapulco',
    price: '$12,500,000 MXN',
    bedrooms: 5,
    bathrooms: 5,
    area: 450,
    type: 'Villa',
    status: 'Venta',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    description: 'Villa privada con alberca, amplias terrazas y espacios diseñados para disfrutar el estilo de vida de Acapulco.'
  },
  {
    id: 3,
    title: 'Departamento premium en Acapulco Diamante',
    location: 'Acapulco Diamante · Guerrero',
    price: '$6,750,000 MXN',
    bedrooms: 3,
    bathrooms: 3,
    area: 190,
    type: 'Departamento',
    status: 'Venta',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
    description: 'Departamento premium con diseño contemporáneo, espacios luminosos y acceso a amenidades exclusivas.'
  },
  {
    id: 4,
    title: 'Residencia moderna en Costa Azul',
    location: 'Costa Azul · Acapulco',
    price: '$7,300,000 MXN',
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    type: 'Casa',
    status: 'Venta',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
    description: 'Propiedad moderna en una zona consolidada de Acapulco, ideal para residencia permanente o inversión.'
  },
  {
    id: 5,
    title: 'Villa contemporánea en Barra Vieja',
    location: 'Barra Vieja · Acapulco',
    price: '$9,800,000 MXN',
    bedrooms: 4,
    bathrooms: 4,
    area: 350,
    type: 'Villa',
    status: 'Venta',
    image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=85',
    description: 'Villa de estilo contemporáneo con privacidad, áreas exteriores y una atmósfera ideal para descansar o invertir.'
  },
  {
    id: 6,
    title: 'Penthouse con vista panorámica',
    location: 'Zona Dorada · Acapulco',
    price: '$10,200,000 MXN',
    bedrooms: 3,
    bathrooms: 3,
    area: 230,
    type: 'Penthouse',
    status: 'Venta',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
    description: 'Penthouse con diseño sofisticado, amplias terrazas y vistas panorámicas en una de las zonas más emblemáticas de Acapulco.'
  }
];
}
