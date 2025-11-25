import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dropdown',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label>{{data.Titulo}}</label>
    <select class="select select-bordered w-full">
      <option *ngFor="let item of data.Opciones?.Opcion">
        {{item}}
      </option>
    </select>
  `
})
export class DropdownComponent {
  @Input() data: any;
}
