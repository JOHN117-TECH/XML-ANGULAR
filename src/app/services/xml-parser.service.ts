import { Injectable } from '@angular/core';


export interface ControlDTO {
    tipo: string;
    nombre?: string;
    props: Record<string, any>;
}

export interface PantallaDTO {
    documento: any;
    tabla: any;
    procesando: any;
    controles: ControlDTO[];
}

@Injectable({ providedIn: 'root' })
export class XmlParserService {

    parseXmlToJson(xmlString: string): any {
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlString, 'text/xml');

        const json = this.xmlToJson(xml.documentElement);
        return json;
    }

    private xmlToJson(xml: any): any {
        let obj: any = {};

        if (xml.nodeType === 1 && xml.attributes.length > 0) {
            for (let j = 0; j < xml.attributes.length; j++) {
                const attribute = xml.attributes.item(j);
                obj[attribute.nodeName] = attribute.nodeValue;
            }
        }

        if (xml.hasChildNodes()) {
            for (let i = 0; i < xml.childNodes.length; i++) {
                const item = xml.childNodes.item(i);

                if (item.nodeType === 3 && item.nodeValue.trim() !== '') {
                    return item.nodeValue.trim();
                }

                if (item.nodeType !== 1) continue;

                const nodeName = item.nodeName;

                if (!obj[nodeName]) {
                    obj[nodeName] = this.xmlToJson(item);
                } else {
                    if (!Array.isArray(obj[nodeName])) obj[nodeName] = [obj[nodeName]];
                    obj[nodeName].push(this.xmlToJson(item));
                }
            }
        }

        return obj;
    }
}
