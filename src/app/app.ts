import { Component, OnInit } from '@angular/core';
import { XmlParserService } from './services/xml-parser.service';
import { DynamicHostComponent } from "./dynamic-host/dynamic-host";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [DynamicHostComponent]
})
export class AppComponent implements OnInit {

  formData: any = null;

  constructor(private xmlSrv: XmlParserService) { }

  ngOnInit() {
    const xmlString = `<Root>
<Documento>
<Nombre>PantallaCotizacion.xml</Nombre>
<Negocio>PROTEGELA</Negocio>
<DocumentoInicial>1</DocumentoInicial>
<ColorFondo>Silver</ColorFondo>
<ImagenFondo> </ImagenFondo>
<EncabezadoDropDownList>Selecciona</EncabezadoDropDownList>
<EventoInicio> </EventoInicio>
</Documento>
<Tabla>
<Ancho>750px</Ancho>
<ColorFondo>White</ColorFondo>
<ImagenFondo> </ImagenFondo>
</Tabla>
<Procesando>
<Ancho>180px</Ancho>
<Alto>30px</Alto>
<ColorFondo>White</ColorFondo>
<ImagenFondo> </ImagenFondo>
<Texto>Procesando...</Texto>
<ClaseEstilo>letraTitulosBold</ClaseEstilo>
</Procesando>
<Controles>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtCodNivel1</Nombre>
<Largo>50px</Largo>
<Texto>13</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_NIVEL1</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtCodNivel2</Nombre>
<Largo>50px</Largo>
<Texto>130</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_NIVEL2</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtCodNivel3</Nombre>
<Largo>50px</Largo>
<Texto>1301</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_NIVEL3</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtCodNivel3Captura</Nombre>
<Largo>50px</Largo>
<Texto>4920</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_NIVEL3_CAPTURA</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSysdate</Nombre>
<Largo>50px</Largo>
<Texto>SYSDATE(0,dd/MM/yyyy)</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030,P2000030,P2000030,P2000030</TablaBuzones>
<CampoBuzones>FEC_EMISION,FEC_EMISION_SPTO,FEC_ACTU,FEC_VALIDEZ</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtTipDuracion</Nombre>
<Largo>50px</Largo>
<Texto>1</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>TIP_DURACION</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtMarcaProrrata</Nombre>
<Largo>50px</Largo>
<Texto>S</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>MCA_PRORRATA</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtAniosMaxDuracion</Nombre>
<Largo>50px</Largo>
<Texto>1</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>ANIOS_MAX_DURACION</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtCodEnvio</Nombre>
<Largo>50px</Largo>
<Texto>1</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_ENVIO</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtDuracionPagoPrima</Nombre>
<Largo>50px</Largo>
<Texto>1</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>DURACION_PAGO_PRIMA</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtPctRegulariza</Nombre>
<Largo>50px</Largo>
<Texto>0</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>PCT_REGULARIZA</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtCodEnvioVar</Nombre>
<Largo>50px</Largo>
<Texto>1</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000020</TablaBuzones>
<CampoBuzones>COD_ENVIO-0-1</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Derecha</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Image</Tipo>
<Nombre>imgLogo</Nombre>
<RutaImagen>../Common/Images/Mercer MARSH.jpg</RutaImagen>
<Ancho>250</Ancho>
<Alto>61</Alto>
<Visible>1</Visible>
<EventoClick> </EventoClick>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblTitulo</Nombre>
<Largo>500px</Largo>
<Texto>PROTÉGELA</Texto>
<Visible>1</Visible>
<ClaseEstilo>letraTitulosBoldBlanca</ClaseEstilo>
<ColorFondo>RoyalBlue</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtDefaultTipoPago</Nombre>
<Largo>50px</Largo>
<Texto>BA</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtDefaultFormaPago</Nombre>
<Largo>50px</Largo>
<Texto>1</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtRamo</Nombre>
<Largo>50px</Largo>
<Texto>281</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030,XML</TablaBuzones>
<CampoBuzones>COD_RAMO,COD_RAMO</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtPolizaGrupo</Nombre>
<Largo>50px</Largo>
<Texto>2810000000001</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>NUM_POLIZA_GRUPO</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtContrato</Nombre>
<Largo>50px</Largo>
<Texto>28116</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>NUM_CONTRATO</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtCuadroComision</Nombre>
<Largo>50px</Largo>
<Texto>1</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_CUADRO_COM</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSector</Nombre>
<Largo>50px</Largo>
<Texto>2</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_SECTOR</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtMcaPolizaAnulada</Nombre>
<Largo>50px</Largo>
<Texto>N</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>MCA_POLIZA_ANULADA</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtMcaImpresion</Nombre>
<Largo>50px</Largo>
<Texto>N</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>MCA_IMPRESION</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtNumRenovaciones</Nombre>
<Largo>50px</Largo>
<Texto>0</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>NUM_RENOVACIONES</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblAgente</Nombre>
<Largo> </Largo>
<Texto>Agente:</Texto>
<Visible>1</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcion</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>QSCodAgente</Nombre>
<Largo>50px</Largo>
<Texto>50195</Texto>
<LongitudTexto>5</LongitudTexto>
<ValidacionCaracteres>validaNumeros</ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>1</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<TablaBuzones>P2000030,P2000030</TablaBuzones>
<CampoBuzones>COD_AGT,COD_GESTOR</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblSuma</Nombre>
<Largo>50px</Largo>
<Texto>Plan:</Texto>
<Visible>1</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcion</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>DropDownList</Tipo>
<Nombre>drpPaquete</Nombre>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<Largo>240px</Largo>
<Visible>1</Visible>
<Disponible>1</Disponible>
<CargaInicial>1</CargaInicial>
<ListaValor>
<ListaPredeterminada>True</ListaPredeterminada>
<NombreListPred>DÍAS</NombreListPred>
<Procedimiento>obtenDias</Procedimiento>
<Tabla> </Tabla>
<Campo> </Campo>
<Version> </Version>
<Datos> </Datos>
</ListaValor>
<MostrarTextoValor>1</MostrarTextoValor>
<Encabezado>1</Encabezado>
<EventoCambio> </EventoCambio>
<Incluir>40012</Incluir>
<Excluir> </Excluir>
<TablaBuzones>P2000020</TablaBuzones>
<CampoBuzones>NUM_PAQUETE-0-1</CampoBuzones>
<Flujos>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</Flujos>
<FlujosCambio>
<Flujo>
<Entrada>drpPaquete=1,2,3</Entrada>
<Salida>FC|FNCPROTA|obtenCotProtegela('CompCotProtegela1','txtRamo','drpPaquete','txtContrato','txtDefaultFormaPago','drpPaquete');muestra('lblEdad');muestra('drpEdad');llenaCombo('drpEdad');muestra('lblClave1');muestra('lblClave2');muestra('lblSi');muestra('lblNo');muestra('lblClave11');muestra('lblClave12');muestra('lblClave13');muestra('lblClave14');muestra('lblPregunta1');muestra('lblPregunta2');muestra('lblPregunta3');muestra('lblPregunta4');muestra('rdoPregunta1Si');muestra('rdoPregunta2Si');muestra('rdoPregunta3Si');muestra('rdoPregunta4Si');muestra('rdoPregunta1No');muestra('rdoPregunta2No');muestra('rdoPregunta3No');muestra('rdoPregunta4No');muestra('lblPeso');muestra('txtPeso');muestra('lblEstatura');muestra('txtEstatura');muestra('butContinuar');verifica('rdoPregunta1No');verifica('rdoPregunta2No');verifica('rdoPregunta3No');verifica('rdoPregunta4No');oculta('lblNoAsegurable');habilita('butContinuar');habilita('valPeso');habilita('valEstatura');desverifica('rdoPregunta1Si');desverifica('rdoPregunta2Si');desverifica('rdoPregunta3Si');desverifica('rdoPregunta4Si');habilita('valEdad');oculta('lblDatosGenerales');oculta('lblDel');oculta('txtDel');oculta('lblAl');oculta('txtAl');oculta('drpMoneda');oculta('lblMoneda');oculta('lblFPago');oculta('drpFPago');oculta('lblTPago');oculta('drpTPago');oculta('lblSuma2');oculta('drpPaquete2');oculta('butContinuarEmision');</Salida>
</Flujo>
<Flujo>
<Entrada>drpPaquete=*</Entrada>
<Salida>oculta('CompCotProtegela1');oculta('lblDatosGenerales');oculta('lblDel');oculta('txtDel');oculta('lblAl');oculta('txtAl');oculta('drpMoneda');oculta('lblMoneda');oculta('lblFPago');oculta('drpFPago');oculta('lblTPago');oculta('drpTpago');oculta('lblSuma2');oculta('drpPaquete2');oculta('butContinuarEmision');</Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum1Cob1</Nombre>
<Largo>50px</Largo>
<Texto>300000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum2Cob1</Nombre>
<Largo>50px</Largo>
<Texto>500000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum3Cob1</Nombre>
<Largo>50px</Largo>
<Texto>600000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSumCob1</Nombre>
<Largo>50px</Largo>
<Texto> </Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum1Cob2</Nombre>
<Largo>50px</Largo>
<Texto>200000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum2Cob2</Nombre>
<Largo>50px</Largo>
<Texto>300000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum3Cob2</Nombre>
<Largo>50px</Largo>
<Texto>400000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSumCob2</Nombre>
<Largo>50px</Largo>
<Texto> </Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum1Cob3</Nombre>
<Largo>50px</Largo>
<Texto>200000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum2Cob3</Nombre>
<Largo>50px</Largo>
<Texto>300000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSum3Cob3</Nombre>
<Largo>50px</Largo>
<Texto>400000-</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtSumCob3</Nombre>
<Largo>50px</Largo>
<Texto> </Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>CompCotProtegela</Tipo>
<Nombre>CompCotProtegela1</Nombre>
<Visible>1</Visible>
<EsTabla>0</EsTabla>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblEspacioCotizacion</Nombre>
<Largo>250px</Largo>
<Texto>Espacio reservado para la cotización</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcionRoja</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblCargoAutomatico</Nombre>
<Largo>500px</Largo>
<Texto>** Solo con cargo automático a tarjeta de crédito o cuenta de cheques.</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraNotasIzquierda</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblClave1</Nombre>
<Largo>50px</Largo>
<Texto>No.</Texto>
<Visible>0</Visible>
<ClaseEstilo>cabeza_tabla</ClaseEstilo>
<ColorFondo>RoyalBlue</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblClave2</Nombre>
<Largo>400px</Largo>
<Texto>Pregunta</Texto>
<Visible>0</Visible>
<ClaseEstilo>cabeza_tablaIzquierda</ClaseEstilo>
<ColorFondo>RoyalBlue</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblSi</Nombre>
<Largo>100px</Largo>
<Texto>Si</Texto>
<Visible>0</Visible>
<ClaseEstilo>cabeza_tabla</ClaseEstilo>
<ColorFondo>RoyalBlue</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblNo</Nombre>
<Largo>100px</Largo>
<Texto>No</Texto>
<Visible>0</Visible>
<ClaseEstilo>cabeza_tabla</ClaseEstilo>
<ColorFondo>RoyalBlue</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>10</NumeroEspacios>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblClave11</Nombre>
<Largo>50px</Largo>
<Texto>1</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblPregunta1</Nombre>
<Largo>400px</Largo>
<Texto>¿Padeció y/o padece enfermedades del pulmón, hígado, riñón, páncreas o de la sangre?</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendasIzquierda</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>10</NumeroEspacios>
</Control>
<Control>
<Tipo>RadioButtonGroup</Tipo>
<NombreGrupo>gpoPregunta1</NombreGrupo>
<Grupo>
<RadioButton>
<Nombre>rdoPregunta1Si</Nombre>
<Texto> </Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<Verificado>0</Verificado>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<ValorFalso>0</ValorFalso>
<ValorVerdadero>1</ValorVerdadero>
<FlujosCambio>
<Flujo>
<Entrada>rdoPregunta1Si=1</Entrada>
<Salida>muestra('lblNoAsegurable');deshabilita('butContinuar');oculta('lblDatosGenerales');oculta('lblDel');oculta('txtDel');oculta('lblAl');oculta('txtAl');oculta('drpMoneda');oculta('lblFPago');oculta('drpFPago');oculta('lblMoneda');oculta('lblTPago');oculta('drpTPago');oculta('lblSuma2');oculta('butContinuarEmision');oculta('drpPaquete2');</Salida>
</Flujo>
</FlujosCambio>
</RadioButton>
</Grupo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>17</NumeroEspacios>
</Control>
<Control>
<Tipo>RadioButtonGroup</Tipo>
<NombreGrupo>gpoPregunta1</NombreGrupo>
<Grupo>
<RadioButton>
<Nombre>rdoPregunta1No</Nombre>
<Texto> </Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<Verificado>0</Verificado>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<ValorFalso>1</ValorFalso>
<ValorVerdadero>0</ValorVerdadero>
<FlujosCambio>
<Flujo>
<Entrada>rdoPregunta1No=0;rdoPregunta2No=0;rdoPregunta3No=0;rdoPregunta4No=0</Entrada>
<Salida>oculta('lblNoAsegurable');habilita('butContinuar');</Salida>
</Flujo>
</FlujosCambio>
</RadioButton>
</Grupo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>17</NumeroEspacios>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblClave12</Nombre>
<Largo>50px</Largo>
<Texto>2</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblPregunta2</Nombre>
<Largo>400px</Largo>
<Texto>¿Padeció y/o padece enfermedades del corazón, afección de las arterias coronarias, infarto al miocardio y/o colesterol-triglicéridos elevados?</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendasIzquierda</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>10</NumeroEspacios>
</Control>
<Control>
<Tipo>RadioButtonGroup</Tipo>
<NombreGrupo>gpoPregunta2</NombreGrupo>
<Grupo>
<RadioButton>
<Nombre>rdoPregunta2Si</Nombre>
<Texto> </Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<Verificado>0</Verificado>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<ValorFalso>0</ValorFalso>
<ValorVerdadero>1</ValorVerdadero>
<FlujosCambio>
<Flujo>
<Entrada>rdoPregunta2Si=1</Entrada>
<Salida>muestra('lblNoAsegurable');deshabilita('butContinuar');oculta('lblDatosGenerales');oculta('lblDel');oculta('txtDel');oculta('lblAl');oculta('txtAl');oculta('drpMoneda');oculta('lblMoneda');oculta('lblFPago');oculta('drpFPago');oculta('lblTPago');oculta('drpTPago');oculta('lblSuma2');oculta('drpPaquete2');oculta('butContinuarEmision');</Salida>
</Flujo>
</FlujosCambio>
</RadioButton>
</Grupo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>17</NumeroEspacios>
</Control>
<Control>
<Tipo>RadioButtonGroup</Tipo>
<NombreGrupo>gpoPregunta2</NombreGrupo>
<Grupo>
<RadioButton>
<Nombre>rdoPregunta2No</Nombre>
<Texto> </Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<Verificado>0</Verificado>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<ValorFalso>1</ValorFalso>
<ValorVerdadero>0</ValorVerdadero>
<FlujosCambio>
<Flujo>
<Entrada>rdoPregunta1No=0;rdoPregunta2No=0;rdoPregunta3No=0;rdoPregunta4No=0</Entrada>
<Salida>oculta('lblNoAsegurable');habilita('butContinuar');</Salida>
</Flujo>
</FlujosCambio>
</RadioButton>
</Grupo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>17</NumeroEspacios>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblClave13</Nombre>
<Largo>50px</Largo>
<Texto>3</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblPregunta3</Nombre>
<Largo>400px</Largo>
<Texto>¿Padeció y/o padece enfermedades de senos, útero y/u ovarios?</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendasIzquierda</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>10</NumeroEspacios>
</Control>
<Control>
<Tipo>RadioButtonGroup</Tipo>
<NombreGrupo>gpoPregunta3</NombreGrupo>
<Grupo>
<RadioButton>
<Nombre>rdoPregunta3Si</Nombre>
<Texto> </Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<Verificado>0</Verificado>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<ValorFalso>0</ValorFalso>
<ValorVerdadero>1</ValorVerdadero>
<FlujosCambio>
<Flujo>
<Entrada>rdoPregunta3Si=1</Entrada>
<Salida>muestra('lblNoAsegurable');deshabilita('butContinuar');oculta('lblDatosGenerales');oculta('lblDel');oculta('txtDel');oculta('lblAl');oculta('txtAl');oculta('drpMoneda');oculta('lblMoneda');oculta('lblFPago');oculta('drpFPago');oculta('lblTPago');oculta('drpTPago');oculta('lblSuma2');oculta('drpPaquete2');oculta('butContinuarEmision');</Salida>
</Flujo>
</FlujosCambio>
</RadioButton>
</Grupo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>17</NumeroEspacios>
</Control>
<Control>
<Tipo>RadioButtonGroup</Tipo>
<NombreGrupo>gpoPregunta3</NombreGrupo>
<Grupo>
<RadioButton>
<Nombre>rdoPregunta3No</Nombre>
<Texto> </Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<Verificado>0</Verificado>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<ValorFalso>1</ValorFalso>
<ValorVerdadero>0</ValorVerdadero>
<FlujosCambio>
<Flujo>
<Entrada>rdoPregunta1No=0;rdoPregunta2No=0;rdoPregunta3No=0;rdoPregunta4No=0</Entrada>
<Salida>oculta('lblNoAsegurable');habilita('butContinuar');</Salida>
</Flujo>
</FlujosCambio>
</RadioButton>
</Grupo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>17</NumeroEspacios>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblClave14</Nombre>
<Largo>50px</Largo>
<Texto>4</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>1</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblPregunta4</Nombre>
<Largo>400px</Largo>
<Texto>¿Padeció y/o padece de cáncer o tumores de cualquier clase?</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendasIzquierda</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>10</NumeroEspacios>
</Control>
<Control>
<Tipo>RadioButtonGroup</Tipo>
<NombreGrupo>gpoPregunta4</NombreGrupo>
<Grupo>
<RadioButton>
<Nombre>rdoPregunta4Si</Nombre>
<Texto> </Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<Verificado>0</Verificado>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<ValorFalso>0</ValorFalso>
<ValorVerdadero>1</ValorVerdadero>
<FlujosCambio>
<Flujo>
<Entrada>rdoPregunta4Si=1</Entrada>
<Salida>muestra('lblNoAsegurable');deshabilita('butContinuar');oculta('lblDatosGenerales');oculta('lblDel');oculta('txtDel');oculta('lblAl');oculta('txtAl');oculta('drpMoneda');oculta('lblMoneda');oculta('lblFPago');oculta('drpFPago');oculta('lblTPago');oculta('drpTPago');oculta('lblSuma2');oculta('drpPaquete2');oculta('butContinuarEmision');</Salida>
</Flujo>
</FlujosCambio>
</RadioButton>
</Grupo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>17</NumeroEspacios>
</Control>
<Control>
<Tipo>RadioButtonGroup</Tipo>
<NombreGrupo>gpoPregunta4</NombreGrupo>
<Grupo>
<RadioButton>
<Nombre>rdoPregunta4No</Nombre>
<Texto> </Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<Verificado>0</Verificado>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<ValorFalso>1</ValorFalso>
<ValorVerdadero>0</ValorVerdadero>
<FlujosCambio>
<Flujo>
<Entrada>rdoPregunta1No=0;rdoPregunta2No=0;rdoPregunta3No=0;rdoPregunta4No=0</Entrada>
<Salida>oculta('lblNoAsegurable');habilita('butContinuar');</Salida>
</Flujo>
</FlujosCambio>
</RadioButton>
</Grupo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>17</NumeroEspacios>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblPeso</Nombre>
<Largo>50px</Largo>
<Texto>Peso (Kgs):</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcion</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtPeso</Nombre>
<Largo>110px</Largo>
<Texto> </Texto>
<LongitudTexto>3</LongitudTexto>
<ValidacionCaracteres>validaNumeros</ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<TablaBuzones>P2000020</TablaBuzones>
<CampoBuzones>NUM_PESO-1-2</CampoBuzones>
<EventoCambio>FC|VALIMC|validaIMC('txtPeso','txtEstatura','txtMaxIMC','txtValidacionIMC');</EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>ValidadorRequeridos</Tipo>
<Nombre>valPeso</Nombre>
<Visible>1</Visible>
<Disponible>1</Disponible>
<ControlAValidar>txtPeso</ControlAValidar>
<ValorInicial> </ValorInicial>
<TextoAlValidar>- Peso</TextoAlValidar>
<ClaseEstilo>EtiquetaGeneralNormalRoja</ClaseEstilo>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>6</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblEstatura</Nombre>
<Largo>50px</Largo>
<Texto>Estatura (mts):</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcion</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtEstatura</Nombre>
<Largo>110px</Largo>
<Texto> </Texto>
<LongitudTexto>4</LongitudTexto>
<ValidacionCaracteres>validaNumerosDecimal</ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<TablaBuzones>P2000020</TablaBuzones>
<CampoBuzones>NUM_ESTATURA-1-2</CampoBuzones>
<EventoCambio>FC|VALIMC|validaIMC('txtPeso','txtEstatura','txtMaxIMC','txtValidacionIMC');</EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>ValidadorRequeridos</Tipo>
<Nombre>valEstatura</Nombre>
<Visible>1</Visible>
<Disponible>1</Disponible>
<ControlAValidar>txtEstatura</ControlAValidar>
<ValorInicial> </ValorInicial>
<TextoAlValidar>- Estatura</TextoAlValidar>
<ClaseEstilo>EtiquetaGeneralNormalRoja</ClaseEstilo>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtMaxIMC</Nombre>
<Largo>50px</Largo>
<Texto>35</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>letraLeyendas</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtValidacionIMC</Nombre>
<Largo>50px</Largo>
<Texto> </Texto>
<LongitudTexto>1</LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>1</Disponible>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>6</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblEdad</Nombre>
<Largo>50px</Largo>
<Texto>Edad:</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcion</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>DropDownList</Tipo>
<Nombre>drpEdad</Nombre>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<Largo>110px</Largo>
<Visible>0</Visible>
<Disponible>0</Disponible>
<CargaInicial>0</CargaInicial>
<ListaValor>
<ListaPredeterminada>False</ListaPredeterminada>
<NombreListPred> </NombreListPred>
<Procedimiento> </Procedimiento>
<Tabla>G2009443_MMX</Tabla>
<Campo> </Campo>
<Version>1</Version>
<Datos>COD_CIA=1,COD_SECTOR=4,FEC_EFEC_SPTO='01012013',NUM_POLIZA_GRUPO='POLGPOGRAL001',NUM_CONTRATO='99999',COD_RAMO=443</Datos>
</ListaValor>
<MostrarTextoValor>0</MostrarTextoValor>
<Encabezado>1</Encabezado>
<EventoCambio> </EventoCambio>
<Incluir> </Incluir>
<Excluir>1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99</Excluir>
<TablaBuzones>P2000020</TablaBuzones>
<CampoBuzones>NUM_EDAD_ASEG-1-2</CampoBuzones>
<Flujos>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</Flujos>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>ValidadorRequeridos</Tipo>
<Nombre>valEdad</Nombre>
<Visible>1</Visible>
<Disponible>1</Disponible>
<ControlAValidar>drpEdad</ControlAValidar>
<ValorInicial>0</ValorInicial>
<TextoAlValidar>- Edad</TextoAlValidar>
<ClaseEstilo>EtiquetaGeneralNormalRoja</ClaseEstilo>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Button</Tipo>
<Nombre>butContinuar</Nombre>
<Largo>120px</Largo>
<Texto>Continuar</Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<EventoClick> </EventoClick>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<ValidarPantalla>1</ValidarPantalla>
<FlujosCambio>
<Flujo>
<Entrada>txtValidacionIMC=1</Entrada>
<Salida>oculta('lblNoAsegurable');muestra('lblDatosGenerales');muestra('lblDel');muestra('txtDel');muestra('lblAl');muestra('txtAl');muestra('lblMoneda');muestra('drpMoneda');muestra('lblFPago');muestra('drpFPago');muestra('lblTPago');muestra('drpTPago');muestra('lblSuma2');muestra('drpPaquete2');muestra('butContinuarEmision');llenaCombo('drpTPago');llenaCombo('drpFPago');llenaCombo('drpPaquete2');llenaCombo('drpMoneda');FC|DEFFPAGO|copiar('txtDefaultFormaPago','drpFPago');FC|DEFTPAGO|copiar('txtDefaultTipoPago','drpTPago');FC|COPPAQ|copiar('drpPaquete','drpPaquete2');deshabilita('drpPaquete2');</Salida>
</Flujo>
<Flujo>
<Entrada>txtValidacionIMC=0</Entrada>
<Salida>muestra('lblNoAsegurable');</Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblNoAsegurable</Nombre>
<Largo>650px</Largo>
<Texto>Lamentamos informarle que el solicitante no cumple con los requisitos de asegurabilidad que estipulan las pol&oacute;ticas vigentes del ramo por lo tanto no es posible ofrecer la cobertura.</Texto>
<Visible>0</Visible>
<ClaseEstilo>letraLeyendasBoldRoja</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblDatosGenerales</Nombre>
<Largo>750px</Largo>
<Texto>Datos Generales</Texto>
<Visible>0</Visible>
<ClaseEstilo>cabeza_tablaIzquierda</ClaseEstilo>
<ColorFondo>RoyalBlue</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblDel</Nombre>
<Largo>100px</Largo>
<Texto>Vigencia del:</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcionDerecha</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtDel</Nombre>
<Largo>88px</Largo>
<Texto>SYSDATE(0,dd/MM/yyyy)</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>0</Disponible>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<TablaBuzones>P2000030,P2000030,P2000031</TablaBuzones>
<CampoBuzones>FEC_EFEC_POLIZA,FEC_EFEC_SPTO,FEC_EFEC_RIESGO</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblAl</Nombre>
<Largo>49px</Largo>
<Texto>al:</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcion</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>TextBox</Tipo>
<Nombre>txtAl</Nombre>
<Largo>88px</Largo>
<Texto>SYSDATE(365,dd/MM/yyyy)</Texto>
<LongitudTexto> </LongitudTexto>
<ValidacionCaracteres> </ValidacionCaracteres>
<Mayusculas>1</Mayusculas>
<Visible>0</Visible>
<Disponible>0</Disponible>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<TablaBuzones>P2000030,P2000030,P2000031</TablaBuzones>
<CampoBuzones>FEC_VCTO_POLIZA,FEC_VCTO_SPTO,FEC_VCTO_RIESGO</CampoBuzones>
<EventoCambio> </EventoCambio>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>4</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblMoneda</Nombre>
<Largo>100px</Largo>
<Texto>Moneda:</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcionDerecha</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>DropDownList</Tipo>
<Nombre>drpMoneda</Nombre>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<Largo>240px</Largo>
<Visible>0</Visible>
<Disponible>0</Disponible>
<CargaInicial>0</CargaInicial>
<ListaValor>
<ListaPredeterminada>False</ListaPredeterminada>
<NombreListPred> </NombreListPred>
<Procedimiento> </Procedimiento>
<Tabla>A1000400</Tabla>
<Campo> </Campo>
<Version>1</Version>
<Datos> </Datos>
</ListaValor>
<MostrarTextoValor>0</MostrarTextoValor>
<Encabezado>1</Encabezado>
<EventoCambio> </EventoCambio>
<Incluir>1</Incluir>
<Excluir> </Excluir>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_MON</CampoBuzones>
<Flujos>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</Flujos>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblFPago</Nombre>
<Largo>100px</Largo>
<Texto>Forma de Pago:</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcionDerecha</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>DropDownList</Tipo>
<Nombre>drpFPago</Nombre>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<Largo>240px</Largo>
<Visible>0</Visible>
<Disponible>1</Disponible>
<CargaInicial>0</CargaInicial>
<ListaValor>
<ListaPredeterminada>True</ListaPredeterminada>
<NombreListPred>FORMA DE PAGO</NombreListPred>
<Procedimiento> </Procedimiento>
<Tabla>A1001403</Tabla>
<Campo> </Campo>
<Version>4</Version>
<Datos>COD_RAMO='401',COD_CIA='1',FEC_EFEC_POLIZA='31122020',COD_MON='1',NUM_CONTRATO='99999'</Datos>
</ListaValor>
<MostrarTextoValor>0</MostrarTextoValor>
<Encabezado>1</Encabezado>
<EventoCambio> </EventoCambio>
<Incluir>1,2,3,4</Incluir>
<Excluir> </Excluir>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>COD_FRACC_PAGO</CampoBuzones>
<Flujos>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</Flujos>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>Espacio</Tipo>
<NumeroEspacios>4</NumeroEspacios>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblTPago</Nombre>
<Largo>100px</Largo>
<Texto>Tipo de Pago:</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcionDerecha</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>DropDownList</Tipo>
<Nombre>drpTPago</Nombre>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<Largo>240px</Largo>
<Visible>0</Visible>
<Disponible>1</Disponible>
<CargaInicial>0</CargaInicial>
<ListaValor>
<ListaPredeterminada>False</ListaPredeterminada>
<NombreListPred> </NombreListPred>
<Procedimiento> </Procedimiento>
<Tabla>A5020200</Tabla>
<Campo> </Campo>
<Version>1</Version>
<Datos>COD_IDIOMA='ES'</Datos>
</ListaValor>
<MostrarTextoValor>0</MostrarTextoValor>
<Encabezado>1</Encabezado>
<EventoCambio> </EventoCambio>
<Incluir>BA,TA</Incluir>
<Excluir> </Excluir>
<TablaBuzones>P2000030</TablaBuzones>
<CampoBuzones>TIP_GESTOR</CampoBuzones>
<Flujos>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</Flujos>
<FlujosCambio>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>Label</Tipo>
<Nombre>lblSuma2</Nombre>
<Largo>127px</Largo>
<Texto>Plan:</Texto>
<Visible>0</Visible>
<ClaseEstilo>EtiquetaGeneralDescripcionDerecha</ClaseEstilo>
<ColorFondo>Transparent</ColorFondo>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
</Control>
<Control>
<Tipo>DropDownList</Tipo>
<Nombre>drpPaquete2</Nombre>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<Largo>240px</Largo>
<Visible>0</Visible>
<Disponible>0</Disponible>
<CargaInicial>0</CargaInicial>
<ListaValor>
<ListaPredeterminada>True</ListaPredeterminada>
<NombreListPred>DÍAS</NombreListPred>
<Procedimiento>obtenDias</Procedimiento>
<Tabla> </Tabla>
<Campo> </Campo>
<Version> </Version>
<Datos> </Datos>
</ListaValor>
<MostrarTextoValor>0</MostrarTextoValor>
<Encabezado>0</Encabezado>
<EventoCambio> </EventoCambio>
<Incluir>1,2,3</Incluir>
<Excluir> </Excluir>
<TablaBuzones> </TablaBuzones>
<CampoBuzones> </CampoBuzones>
<Flujos>
<Flujo>
<Entrada> </Entrada>
<Salida> </Salida>
</Flujo>
</Flujos>
<FlujosCambio>
<Flujo>
<Entrada>drpPaquete=1</Entrada>
<Salida>FC|CSM1CB1|copiar('txtSum1Cob1','txtSumCob1');FC|CSM1CB2|copiar('txtSum1Cob2','txtSumCob2');FC|CSM1CB3|copiar('txtSum1Cob3','txtSumCob3');</Salida>
</Flujo>
<Flujo>
<Entrada>drpPaquete=2</Entrada>
<Salida>FC|CSM2CB1|copiar('txtSum2Cob1','txtSumCob1');FC|CSM2CB2|copiar('txtSum2Cob2','txtSumCob2');FC|CSM2CB3|copiar('txtSum2Cob3','txtSumCob3');</Salida>
</Flujo>
<Flujo>
<Entrada>drpPaquete=3</Entrada>
<Salida>FC|CSM3CB1|copiar('txtSum3Cob1','txtSumCob1');FC|CSM3CB2|copiar('txtSum3Cob2','txtSumCob2');FC|CSM3CB3|copiar('txtSum3Cob3','txtSumCob3');</Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Centro</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>XML</Tipo>
<RutaXML>wNegocios/PROTEGELA/PantallaEmision.xml</RutaXML>
<EliminarValoresActuales>0</EliminarValoresActuales>
</Control>
<Control>
<Tipo>Button</Tipo>
<Nombre>butContinuarEmision</Nombre>
<Largo>120px</Largo>
<Texto>Continuar a Emisión</Texto>
<Visible>0</Visible>
<Disponible>1</Disponible>
<EventoClick> </EventoClick>
<ClaseEstilo>EtiquetaGeneralNormalNegro</ClaseEstilo>
<ValidarPantalla>0</ValidarPantalla>
<FlujosCambio>
<Flujo>
<Entrada>txtValidacionIMC=1</Entrada>
<Salida>redireccion('XML|wNegocios/PROTEGELA/PantallaEmision.xml|0');</Salida>
</Flujo>
<Flujo>
<Entrada>txtValidacionIMC=0</Entrada>
<Salida>muestra('lblNoAsegurable');</Salida>
</Flujo>
</FlujosCambio>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
<Control>
<Tipo>SaltoLinea</Tipo>
<AlineacionNuevaLinea>Izquierda</AlineacionNuevaLinea>
</Control>
</Controles>
</Root>
    `;


    this.formData = this.xmlSrv.parseXmlToJson(xmlString);

    console.log(this.formData)
  }
}
