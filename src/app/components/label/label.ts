import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-label',
  template: `<p class="font-bold">{{ data.Text }}</p>`
})
export class LabelComponent {
  @Input() data: any;
}
