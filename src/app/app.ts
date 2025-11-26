import { Component, OnInit } from '@angular/core';
import { XmlParserService } from './services/xml-parser.service';
import { DynamicHostComponent } from "./dynamic-host/dynamic-host";
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [RouterOutlet]
})
export class AppComponent implements OnInit {

  formData: any = null;

  constructor(private http: HttpClient, private xmlSrv: XmlParserService) { }

  ngOnInit() {
    // 1. Leer el json con la lista
    /* this.http.get<any>('assets/files.json').subscribe(fileList => {

      const xmlFiles = fileList.xmlFiles;

      xmlFiles.forEach((fileName: string) => {

        this.http.get(`assets/${fileName}`, { responseType: 'text' })
          .subscribe(xml => {
            const parsed = this.xmlSrv.parse(xml);
            this.formData = this.xmlSrv.parse(xml);
            console.log(`XML CARGADO: ${fileName}`, parsed);
          });

      });

    }); */
  }
}
