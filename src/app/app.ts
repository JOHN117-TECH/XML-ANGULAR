import { Component, OnInit } from '@angular/core';
import { XmlParserService } from './services/xml-parser.service';
import { DynamicHostComponent } from "./dynamic-host/dynamic-host";
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [HttpClientModule, DynamicHostComponent]
})
export class AppComponent implements OnInit {

  formData: any = null;

  constructor(private http: HttpClient, private xmlSrv: XmlParserService) { }

  ngOnInit() {

    this.http.get('assets/form.xml', { responseType: 'text' })
      .subscribe(xml => {
        this.formData = this.xmlSrv.parse(xml);
        console.log(this.formData);
      });
  }
}
