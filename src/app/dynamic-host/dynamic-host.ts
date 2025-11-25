import {
  Component, ComponentFactoryResolver, ViewChild,
  ViewContainerRef, Input, OnInit
} from '@angular/core';
import { componentMapper } from '../mappers/component-mapper';

@Component({
  selector: 'app-dynamic-host',
  template: `<ng-template #container></ng-template>`
})
export class DynamicHostComponent implements OnInit {

  @ViewChild('container', { read: ViewContainerRef, static: true }) container!: ViewContainerRef;
  @Input() xmlData: any = {};

  constructor(private cfr: ComponentFactoryResolver) { }

  ngOnInit() {
    this.render(this.xmlData);
  }


  render(node: any) {
    if (!node || typeof node !== 'object') return;

    Object.keys(node).forEach(key => {
      const item = node[key];

      if (componentMapper[key]) {
        const factory = this.cfr.resolveComponentFactory(componentMapper[key]);
        const componentRef = this.container.createComponent(factory);

        (componentRef.instance as any).data = item;

      } else if (typeof item === 'object') {
        this.render(item);
      }
    });
  }
}
