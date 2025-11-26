import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Data, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { XmlParserService } from '../../services/xml-parser.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-page-xml',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <pre class="text-sm bg-gray-900 text-green-300 p-2 rounded">
      {{ data | json }}
    </pre>
  `
})
export class PageXmlComponent implements OnInit {

    data: any = null;

    constructor(
        private route: ActivatedRoute,
        private http: HttpClient,
        private xmlSrv: XmlParserService
    ) { }

    ngOnInit() {

        const staticXml = this.route.snapshot.data['xml'];
        const dynamicXml = this.route.snapshot.params['name'];

        const xmlFile = staticXml ?? dynamicXml;

        this.http.get(`assets/${xmlFile}`, { responseType: 'text' })
            .subscribe(xml => {
                this.data = this.xmlSrv.parse(xml);
            });

    }
}
