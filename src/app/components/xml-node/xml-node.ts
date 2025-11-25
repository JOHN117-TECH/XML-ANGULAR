import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component({
    selector: 'app-xml-node',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="xml-node">

      <!-- Atributos -->
      <div *ngFor="let key of attributeKeys()">
        <b>{{ key }}</b>: {{ node[key] }}
      </div>

      <!-- Texto -->
      <div *ngIf="node['#text']">
        {{ node['#text'] }}
      </div>

      <!-- Hijos -->
      <div *ngFor="let key of childKeys()">
        <div class="xml-tag">{{ key }}</div>
        <div class="xml-children">
            <app-xml-node 
                *ngFor="let child of node[key]" 
                [node]="child">
            </app-xml-node>
        </div>
      </div>

    </div>
  `,
    styles: [`
     .xml-node { margin-left: 15px; padding-left: 5px; border-left: 1px dashed #aaa; }
     .xml-tag  { color: #6b46c1; font-weight: bold; }
     .xml-children { margin-left: 12px; }
  `]
})
export class XmlNodeComponent {

    @Input() node: any;

    attributeKeys() {
        return Object.keys(this.node).filter(k => k.startsWith("@"));
    }

    childKeys() {
        return Object.keys(this.node)
            .filter(k => !k.startsWith("@") && k !== "#text");
    }
}
