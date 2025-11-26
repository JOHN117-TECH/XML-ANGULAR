import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class XmlParserService {

    parse(xmlString: string): any {
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlString, "application/xml");

        if (xml.querySelector("parsererror")) {
            throw new Error("XML inválido");
        }

        return this.nodeToJson(xml.documentElement);
    }

    private nodeToJson(node: any): any {
        let obj: any = {};
        let hasElementChild = false;

        // Atributos
        if (node.attributes && node.attributes.length > 0) {
            for (let attr of node.attributes) {
                obj[`@${attr.name}`] = attr.value;
            }
        }

        // Iterar hijos
        for (let child of node.childNodes) {

            // Si es texto
            if (child.nodeType === 3) {
                const text = child.nodeValue.trim();
                if (text) {
                    obj = text; // si NO tiene más nodos hijos → texto directo
                }
                continue;
            }

            // Si es elemento
            if (child.nodeType === 1) {
                hasElementChild = true;
                const childName = child.nodeName;
                const childObj = this.nodeToJson(child);

                // Si el nodo no existe aún
                if (!(childName in obj)) {
                    obj[childName] = childObj;
                }

                // Si ya existe, convertir a array
                else {
                    // Primer elemento → lo convertimos en array
                    if (!Array.isArray(obj[childName])) {
                        obj[childName] = [obj[childName]];
                    }

                    obj[childName].push(childObj);
                }
            }
        }

        return obj;
    }
}
