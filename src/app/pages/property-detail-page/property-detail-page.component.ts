import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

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
  guests?: number;
}

@Component({
  selector: 'app-property-detail-page',
  standalone: false,
  templateUrl: './property-detail-page.component.html',
  styleUrls: ['./property-detail-page.component.css']
})
export class PropertyDetailPageComponent implements OnInit {

  property?: Property;

  properties: Property[] = [

    // =========================================================
    // PROPIEDADES EN VENTA
    // =========================================================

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
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90',
      description: 'Penthouse con diseño sofisticado, amplias terrazas y vistas panorámicas en una de las zonas más emblemáticas de Acapulco.'
    },


    // =========================================================
    // PROPIEDADES EN RENTA
    // =========================================================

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
      image: 'https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1600&q=90',
      description: 'Villa de estilo contemporáneo con privacidad, terraza, áreas exteriores y una atmósfera ideal para vivir Acapulco.'
    },


    // =========================================================
    // RENTA VACACIONAL
    // =========================================================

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
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90',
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
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=90',
      description: 'Villa premium con amplios espacios, alberca y zonas sociales pensadas para grupos que buscan privacidad y confort.'
    }

  ];


  constructor(
    private route: ActivatedRoute
  ) {}


  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = Number(params.get('id'));

      this.property = this.properties.find(
        property => property.id === id
      );

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

    });

  }


  // =========================================================
  // TIPO DE OPERACIÓN
  // =========================================================

  get isRental(): boolean {
    return this.property?.status === 'Renta';
  }


  get isVacationRental(): boolean {
    return this.property?.status === 'Renta vacacional';
  }


  get isSale(): boolean {
    return this.property?.status === 'Venta';
  }


  // =========================================================
  // RUTA PARA REGRESAR
  // =========================================================

  get backRoute(): string {

    if (this.isVacationRental) {
      return '/renta-vacacional';
    }

    if (this.isRental) {
      return '/rentar';
    }

    return '/comprar';

  }


  // =========================================================
  // TEXTO DEL BOTÓN PRINCIPAL
  // =========================================================

  get actionText(): string {

    if (this.isVacationRental) {
      return 'Consultar disponibilidad';
    }

    if (this.isRental) {
      return 'Solicitar información de renta';
    }

    return 'Solicitar información';

  }


  // =========================================================
  // TEXTO DEL PRECIO
  // =========================================================

  get priceLabel(): string {

    if (this.isVacationRental) {
      return 'Precio por noche';
    }

    if (this.isRental) {
      return 'Precio de renta';
    }

    return 'Precio de venta';

  }


  // =========================================================
  // TEXTO PARA REGRESAR
  // =========================================================

  get backText(): string {

    if (this.isVacationRental) {
      return 'Volver a renta vacacional';
    }

    if (this.isRental) {
      return 'Volver a rentas';
    }

    return 'Volver a propiedades';

  }

}