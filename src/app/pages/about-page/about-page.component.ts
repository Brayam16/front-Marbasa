import { Component } from '@angular/core';

interface ValueItem {
  number: string;
  title: string;
  description: string;
  image: string;
}

interface Milestone {
  year: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about-page',
  standalone: false,
  templateUrl: './about-page.component.html',
  styleUrls: ['./about-page.component.css']
})
export class AboutPageComponent {

  values: ValueItem[] = [
    {
      number: '01',
      title: 'Elegancia con propósito',
      description: 'Cuidamos cada detalle porque la forma en que se presenta una propiedad también forma parte de su valor.',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'
    },
    {
      number: '02',
      title: 'Transparencia',
      description: 'Trabajamos con información clara, procesos definidos y comunicación directa en cada etapa.',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85'
    },
    {
      number: '03',
      title: 'Excelencia en el detalle',
      description: 'Cada propiedad recibe atención estratégica desde su análisis hasta su presentación y comercialización.',
      image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85'
    },
    {
      number: '04',
      title: 'Visión de largo plazo',
      description: 'Pensamos más allá de una operación. Buscamos construir relaciones y decisiones con sentido patrimonial.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85'
    },
    {
      number: '05',
      title: 'Cercanía humana',
      description: 'Detrás de cada propiedad existe una persona, una necesidad y una historia que merece ser escuchada.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85'
    },
    {
      number: '06',
      title: 'Ambición con integridad',
      description: 'Buscamos crecer, evolucionar y generar valor sin perder claridad, ética y responsabilidad.',
      image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=85'
    }
  ];

  milestones: Milestone[] = [
    {
      year: '01',
      title: 'Conocemos',
      description: 'Entendemos cada propiedad, zona, necesidad y objetivo antes de proponer una estrategia.'
    },
    {
      year: '02',
      title: 'Analizamos',
      description: 'Evaluamos mercado, posicionamiento, precio, oportunidades y potencial patrimonial.'
    },
    {
      year: '03',
      title: 'Diseñamos',
      description: 'Construimos una estrategia inmobiliaria adecuada para cada operación.'
    },
    {
      year: '04',
      title: 'Acompañamos',
      description: 'Mantenemos comunicación y seguimiento durante todo el proceso.'
    }
  ];

}