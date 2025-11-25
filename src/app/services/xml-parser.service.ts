import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class XmlParserService {

    parse(xmlString: string): any {
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlString, 'application/xml');

        if (xml.querySelector("parsererror")) {
            throw new Error("XML inválido o mal formado");
        }

        return this.nodeToJson(xml.documentElement);
    }

    private nodeToJson(node: any): any {
        let obj: any = {};

        // Atributos
        if (node.attributes) {
            for (let i = 0; i < node.attributes.length; i++) {
                const attr = node.attributes[i];
                obj[`@${attr.nodeName}`] = attr.nodeValue;
            }
        }

        // Hijos
        for (let i = 0; i < node.childNodes.length; i++) {
            const child = node.childNodes[i];

            // Ignorar espacios en blanco
            if (child.nodeType === 3 && child.nodeValue.trim() === "") continue;

            if (child.nodeType === 3) {
                obj["#text"] = child.nodeValue.trim();
            } else {
                const name = child.nodeName;

                if (!obj[name]) obj[name] = [];
                obj[name].push(this.nodeToJson(child));
            }
        }

        return obj;
    }
}
