import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { Component } from '@angular/core';
import { propertyOperations } from '../../core/properties.service';

@Component({
  selector: 'app-properties-page',
  templateUrl: './properties-page.component.html',
  styleUrls: ['./properties-page.component.css']
})
export class PropertiesPageComponent {
  readonly operations = propertyOperations.filter(operation => operation !== 'Renta vacacional');
  constructor(private route: ActivatedRoute) {}

  readonly filters = this.route.queryParamMap.pipe(map(params => ({
    operation: this.operations.find(op => op === params.get('operacion')),
    query: params.get('q')?.trim() || ''
  })));
}
