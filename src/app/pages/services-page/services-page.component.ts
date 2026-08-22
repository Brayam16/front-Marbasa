import { Component } from '@angular/core';

interface Service {
  number: string;
  title: string;
  description: string;
  image: string;
  route: string;
  action: string;
}

@Component({
  selector: 'app-services-page',
  standalone: false,
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.css']
})
export class ServicesPageComponent {

  services: Service[] = [
    {
      number: '01',
      title: 'Compra de propiedades',
      description: 'Te acompañamos en la búsqueda y selección de propiedades en Acapulco, considerando ubicación, estilo de vida y valor patrimonial.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      route: '/comprar',
      action: 'Ver propiedades'
    },
    {
      number: '02',
      title: 'Renta residencial',
      description: 'Encontramos espacios que se adapten a tus necesidades, presupuesto y estilo de vida dentro de las principales zonas de Acapulco.',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
      route: '/rentar',
      action: 'Ver rentas'
    },
    {
      number: '03',
      title: 'Renta vacacional',
      description: 'Seleccionamos villas, residencias y departamentos para crear experiencias memorables durante tu estancia en Acapulco.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      route: '/renta-vacacional',
      action: 'Ver estancias'
    },
    {
      number: '04',
      title: 'Venta de propiedades',
      description: 'Diseñamos una estrategia de posicionamiento, presentación y comercialización para ayudarte a vender mejor tu propiedad.',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
      route: '/vender',
      action: 'Quiero vender'
    },
    {
      number: '05',
      title: 'Inversión inmobiliaria',
      description: 'Identificamos propiedades con potencial de transformación, renta, reposicionamiento y crecimiento patrimonial.',
      image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=85',
      route: '/invertir',
      action: 'Ver oportunidades'
    },
    {
      number: '06',
      title: 'Asesoría inmobiliaria',
      description: 'Analizamos tus objetivos y te ayudamos a tomar decisiones con mayor claridad antes de comprar, vender, rentar o invertir.',
      image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=85',
      route: '/contacto',
      action: 'Hablar con un asesor'
    }
  ];

}