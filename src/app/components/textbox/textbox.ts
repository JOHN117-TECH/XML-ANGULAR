import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-textbox',
  template: `
    <div>
      <label>{{data.Etiqueta}}</label>
      <input class="input input-bordered w-full" [placeholder]="data.Placeholder"/>
    </div>
  `
})
export class TextboxComponent {
  @Input() data: any;
}
