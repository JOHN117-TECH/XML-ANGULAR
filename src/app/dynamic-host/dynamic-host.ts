import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { XmlNodeComponent } from "../components/xml-node/xml-node";
import { XmlParserService } from "../services/xml-parser.service";
import { BehaviorSubject, catchError, Observable, of, tap } from "rxjs";
import { HttpClient } from "@angular/common/http";

@Component({
  selector: 'app-dynamic-host',
  standalone: true,
  templateUrl: './dynamic-host.html',
  imports: [CommonModule]
})
export class DynamicHostComponent {
  estructura$ = new BehaviorSubject<any | null>(null);
  imagenPath = 'assets/common/images/';
  errorMsg = '';

  constructor(private http: HttpClient, private xmlService: XmlParserService) { }

  ngOnInit() {

    this.http.get<any>('assets/files.json').subscribe(fileList => {

      const xmlFiles = fileList.xmlFiles;

      xmlFiles.forEach((fileName: string) => {

        this.http.get(`assets/${fileName}`, { responseType: 'text' })
          .subscribe(xml => {
            const parsed = this.xmlService.parse(xml);

            console.log('XML CARGADO:', fileName, parsed);

            // 🔥 Emite solo el archivo que corresponde a la ruta
            if (location.pathname.includes(fileName.replace('.xml', ''))) {
              this.estructura$.next(parsed);
            }
          });

      });

    });
    /* this.estructura$ = this.xmlService.parse('assets/inicio.xml').pipe(
      tap((data: any) => console.log('XML:', data)),
      catchError((err: any) => {
        console.error('Error al leer XML:', err);
        this.errorMsg = 'Hubo un problema al cargar la información. Intenta más tarde.';
        return of(null);
      })
    ); */
  }
}
