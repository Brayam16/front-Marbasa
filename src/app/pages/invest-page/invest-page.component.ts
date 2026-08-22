import { Component } from '@angular/core';

interface InvestmentOpportunity {
  id: number;
  title: string;
  location: string;
  investmentFrom: string;
  projectedReturn: string;
  term: string;
  type: string;
  status: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-invest-page',
  standalone: false,
  templateUrl: './invest-page.component.html',
  styleUrls: ['./invest-page.component.css']
})
export class InvestPageComponent {

  opportunities: InvestmentOpportunity[] = [
    {
      id: 301,
      title: 'Villa para remodelación en Las Brisas',
      location: 'Las Brisas · Acapulco',
      investmentFrom: '$4,500,000 MXN',
      projectedReturn: '18% estimado',
      term: '18 - 24 meses',
      type: 'Remodelación',
      status: 'Oportunidad',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
      description: 'Propiedad con potencial de transformación para reposicionamiento, remodelación y posterior comercialización.'
    },
    {
      id: 302,
      title: 'Departamento para renta en Acapulco Diamante',
      location: 'Acapulco Diamante · Guerrero',
      investmentFrom: '$3,200,000 MXN',
      projectedReturn: '12% estimado',
      term: '12 - 18 meses',
      type: 'Renta',
      status: 'Oportunidad',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85',
      description: 'Departamento seleccionado por ubicación, demanda y potencial para generar flujo mediante renta residencial.'
    },
    {
      id: 303,
      title: 'Villa para renta vacacional en Barra Vieja',
      location: 'Barra Vieja · Acapulco',
      investmentFrom: '$5,800,000 MXN',
      projectedReturn: '16% estimado',
      term: '18 - 24 meses',
      type: 'Renta vacacional',
      status: 'Oportunidad',
      image: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=85',
      description: 'Villa con potencial para operación vacacional mediante mejoras estratégicas en diseño, equipamiento y experiencia.'
    },
    {
      id: 304,
      title: 'Residencia para reposicionamiento en Costa Azul',
      location: 'Costa Azul · Acapulco',
      investmentFrom: '$4,900,000 MXN',
      projectedReturn: '15% estimado',
      term: '18 meses',
      type: 'Reposicionamiento',
      status: 'Oportunidad',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85',
      description: 'Propiedad residencial con posibilidades de modernización y mejora de valor a través de una intervención estratégica.'
    },
    {
      id: 305,
      title: 'Penthouse para operación premium',
      location: 'Zona Dorada · Acapulco',
      investmentFrom: '$6,700,000 MXN',
      projectedReturn: '14% estimado',
      term: '24 meses',
      type: 'Operación premium',
      status: 'Oportunidad',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
      description: 'Penthouse con oportunidad de posicionamiento premium mediante diseño interior y estrategia de comercialización.'
    },
    {
      id: 306,
      title: 'Residencia de oportunidad en Punta Diamante',
      location: 'Punta Diamante · Acapulco',
      investmentFrom: '$7,500,000 MXN',
      projectedReturn: '17% estimado',
      term: '24 - 30 meses',
      type: 'Plusvalía',
      status: 'Oportunidad',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
      description: 'Residencia seleccionada por ubicación y potencial patrimonial dentro de una de las zonas de mayor posicionamiento de Acapulco.'
    }
  ];

}