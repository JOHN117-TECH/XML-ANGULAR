import { Routes } from '@angular/router';
import { PageXmlComponent } from './components/page-xml/page-xml';
import { DynamicHostComponent } from './dynamic-host/dynamic-host';

export const routes: Routes = [
    { path: 'form', component: DynamicHostComponent, data: { xml: 'form.xml' } },
    //{ path: 'inicio', component: PageXmlComponent, data: { xml: 'inicio.xml' } },
    { path: 'inicio', component: DynamicHostComponent, data: { xml: 'inicio.xml' } },
    // Ruta dinámica (opcional)
    { path: 'xml/:name', component: PageXmlComponent },

    { path: '**', redirectTo: 'form' }
];
