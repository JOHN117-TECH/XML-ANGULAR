import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { XmlNodeComponent } from "../components/xml-node/xml-node";

@Component({
  selector: 'app-dynamic-host',
  template: `
    <div class="xml-tree">
      <ng-container *ngIf="data">
         <app-xml-node [node]="data"></app-xml-node>
      </ng-container>
    </div>
  `,
  standalone: true,
  imports: [CommonModule, XmlNodeComponent]
})
export class DynamicHostComponent {
  @Input() data: any;
}
