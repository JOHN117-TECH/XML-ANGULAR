import { Component, Input } from '@angular/core';
import { JsonPipe, CommonModule } from '@angular/common';

@Component({
    standalone: true,
    selector: 'app-default-control',
    template: `
    <pre class="text-xs bg-gray-900 text-green-300 p-2 rounded">
      {{ data | json }}
    </pre>
  `,
    imports: [CommonModule, JsonPipe]
})
export class DefaultControlComponent {
    @Input() data: any;
}
