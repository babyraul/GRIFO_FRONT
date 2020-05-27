import jsPDF from "jspdf";
import QRCode from "qrcode";
import { Style, Section } from "../pages/RegistroVentas/ClasesImpresion";
import { VALE } from "../Global";
import "react-moment";
import moment from "moment";
import {loadLogoByRUC,loadImagePublic,getLoadImage} from "./funcionesGlobales";
import printBlob from "./printBlob";

export async function crearDocPDF(DetallesVenta, Venta) {
  // chrome://restart
  // --kiosk-printing
  // --disable-print-preview
  //window.print();
  // debugger;

  const DetalleVentaFormateado = DetallesVenta.map((producto)=> {
    return {
      ...producto,
      PrecioVenta: producto.PrecioVenta.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}),
      Importe: producto.Importe.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}),
      Descuento: producto.Descuento.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})
    }
  })

  let doc = new jsPDF({});

  const logoP = loadLogoByRUC(Venta.Ruc,"logo");

  const logo = await logoP;
  doc.addImage(logo, "JPEG", 20, 10, 80, 20);

  const pageHeight =
    doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
  const pageWidth =
    doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

  /** Empresa Info**/
  const EmpresaTittleStyle = new Style(10, "bold", 1.5);
  const EmpresaTittleSection = new Section(
    doc,
    145,
    21,
    EmpresaTittleStyle,
    55
  );

  EmpresaTittleSection.write(Venta.Empresa.toUpperCase(), EmpresaTittleStyle);
  EmpresaTittleSection.write(Venta.Ruc)
  const EmpresaDataStyle = new Style(8, "normal", 1.5);
  //   const EmpresaDataSection = new Section(doc, 145, 44, 60);
  const EmpresaDataSection = new Section(
    doc,
    EmpresaTittleSection.x,
    EmpresaTittleSection.endY + 3,
    EmpresaDataStyle,
    EmpresaTittleSection.width
  );
  
  EmpresaDataSection.write(Venta.Direccion.toUpperCase());
  EmpresaDataSection.write(Venta.Sucursal.toUpperCase());  

 
  const ComprobanteStyle = new Style(10, "bold", 1.5, 'center');
  const ComprobanteSection = new Section(
    doc,
    EmpresaDataSection.x,
    EmpresaDataSection.endY + 3,
    ComprobanteStyle,
    EmpresaDataSection.width,
    null,
    2
  );

  ComprobanteSection.write([
    Venta.TipoComprobante.toUpperCase(),
    Venta.Serie.toUpperCase() + " - " + Venta.NumeroComprobante
  ]);

  /**
   * Nota de credito
   */
  const NCComprobanteStyle = new Style(6, "bold", 1.5, 'center');
  const NCComprobanteData = []
  if (Venta.Motivo)                 NCComprobanteData.push(Venta.Motivo);
  if (Venta.ComprobanteModificado)  NCComprobanteData.push(Venta.ComprobanteModificado);
  if (NCComprobanteData.length > 0) {
    //ComprobanteSection.write("");
    ComprobanteSection.write(NCComprobanteData, NCComprobanteStyle);
  }
  
  ComprobanteSection.drawBox(1)
   

  /** Cliente */

  const clienteStyle = new Style(8, "normal", 1.5);
  const clienteSection = new Section(
    doc,
    20,
    40,
    clienteStyle,
    EmpresaTittleSection.x - 20
  );

  clienteSection.write(`FECHA DE EMISIÓN: ${moment(Venta.FechaEmision).format("DD-MM-YYYY")}`);
  clienteSection.write(`DNI / RUC: ${Venta.NroTipoDocumento}`);
  clienteSection.write(
    `NOMBRE / RAZÓN SOCIAL: ${Venta.RazonSocial}`,
    clienteStyle
  );
  if (Venta.ClienteDireccion) {
    clienteSection.write(`DIRECCIÓN: ${Venta.ClienteDireccion}`);
  }

  const startYTabla = Math.max(ComprobanteSection.endY, clienteSection.endY) + 3;
  doc.setFontSize(8);
  doc.autoTable({
    body: DetalleVentaFormateado,
    bodyStyles: { fontSize: 7 },
    headStyles: { fontSize: 8 },
    startY: startYTabla,
    margin: {
      right: 10,
      left: 10,
      bottom: 10
    },
    columnStyles: {
      NombreProducto: { cellWidth: 60 },
      PrecioVenta:{halign:'right'},
      Importe:{halign:'right'},
    },
    styles: {
      overflow: "linebreak",
      lineWidth: 0.1,
      tableWidth: "auto",
      cellWidth: "auto",
      halign: "center"
    },
    PageBreak: "avoid",
    columns: [
      { header: "ITEM", dataKey: "Indice" },
      { header: "CÓDIGO", dataKey: "Codigo" },
      { header: "DESCRIPCIÓN", dataKey: "NombreProducto" },
      { header: "CANTIDAD", dataKey: "Cantidad" },
      { header: "MEDIDA", dataKey: "Unidad" },
      { header: "PRECIO", dataKey: "PrecioVenta" },
      { header: "DESCUENTO", dataKey: "Descuento" },
      { header: "IMPORTE", dataKey: "Importe" }
    ],
    theme: "plain"
  });

  let finalTable = doc.autoTable.previous.finalY;

  /** CREACIÓN DEL QR **/

  let QR = await QRCode.toDataURL(
    Venta.Ruc +
      "|" +
      Venta.CodigoTipoComprobante +
      "|" +
      Venta.Serie +
      "|" +
      Venta.NumeroComprobante +
      "|" +
      Venta.IGV +
      "|" +
      Venta.Total +
      "|" +
      moment(Venta.FechaEmision).format("DD-MM-YYYY") +
      "|" +
      Venta.CodigoDocumentoCliente +
      "|" +
      Venta.NroTipoDocumento +
      "|"
  );
  const imgQR = await getLoadImage(QR)
  const imgQRmmHeight = imgQR.height / 3.779528 + 13; // conversión de tamaño de la imagen de pixeles a milimetros

  /** TOTALES**/

  const totalesStyle = new Style(10, "bold", 1.15, 'right');
  const totalesTittleSection = new Section(doc, 130, 0, totalesStyle, 40);

  let totalesTitle = ["TOTAL:  "  + `${Venta.Simbolo}`];

  if (Venta.DescuentoTotal > 0)  totalesTitle.push("DESCUENTO:  " + `${Venta.Simbolo}`)
  if (Venta.Vuelto > 0)  totalesTitle.push("VUELTO:  "  + `${Venta.Simbolo}`)


  if (Venta.IdTipoDocumentoSunat !== VALE) {
    const ImpuestosTitle = [];

    if (Venta.Gravadas > 0) ImpuestosTitle.push("GRAVADO:  " + `${Venta.Simbolo}`)
    if (Venta.Exoneradas > 0) ImpuestosTitle.push( "EXONERADO:  " + `${Venta.Simbolo}`)
    if (Venta.Inafectas > 0) ImpuestosTitle.push("INAFECTO:  " + `${Venta.Simbolo}`)
    if (Venta.Gratuitas > 0) ImpuestosTitle.push("GRATUITO:  " + `${Venta.Simbolo}`)
    if (Venta.IGV > 0) ImpuestosTitle.push("IGV:  " + `${Venta.Simbolo}`)
    if (Venta.ICBPER > 0) ImpuestosTitle.push("ICBPER:  " + `${Venta.Simbolo}`)
    if (Venta.ISC > 0) ImpuestosTitle.push("ISC:  " + `${Venta.Simbolo}`)
    if (Venta.IVAP > 0) ImpuestosTitle.push("IVAP:  " + `${Venta.Simbolo}`)

    totalesTitle = [...ImpuestosTitle, ...totalesTitle];
  }

  const totalesTitleSectionHeight =
    totalesTittleSection.getHeight(totalesTitle) + 17;
  totalesTittleSection.y = pageHeight - totalesTitleSectionHeight;

  const gravadas = Venta.Gravadas.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const exoneradas = Venta.Exoneradas.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const inafectas = Venta.Inafectas.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const gratuitas = Venta.Gratuitas.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const igv = Venta.IGV.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const icbper = Venta.ICBPER.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const isc = Venta.ISC.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const ivap = Venta.IVAP.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const total = Venta.Total.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const vuelto = Venta.Vuelto.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";
  const descuento = Venta.DescuentoTotal.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}) || "0.00";

  const totalesMontoSection = new Section(doc, 160, 0, totalesStyle, 40);

  let totales = [    
    `${total}`
  ];

  if (Venta.DescuentoTotal > 0) totales.push(descuento)
  if (Venta.Vuelto > 0) totales.push(vuelto)

  if (Venta.IdTipoDocumentoSunat !== VALE) {
    let Impuestos = [];

    if (Venta.Gravadas > 0)  Impuestos.push(gravadas)
    if (Venta.Exoneradas > 0)  Impuestos.push(exoneradas)
    if (Venta.Inafectas > 0)  Impuestos.push(inafectas)
    if (Venta.Gratuitas > 0)  Impuestos.push(gratuitas)
    if (Venta.IGV > 0)  Impuestos.push(igv)
    if (Venta.ICBPER > 0)  Impuestos.push(icbper)
    if (Venta.ISC > 0)  Impuestos.push(isc)
    if (Venta.IVAP > 0)  Impuestos.push(ivap)
   

    totales = [...Impuestos, ...totales];
  }

  const totalesMontoHeight = totalesMontoSection.getHeight(totales) + 17;
  totalesMontoSection.y = pageHeight - totalesMontoHeight;

  /***/

  const ObservacionesStyle = new Style(9, "normal");
  const ObservacionesSection = new Section(doc, 20, 0, ObservacionesStyle, 60);

  let observacionesSectionHeight;
  let observaciones;
  if (Venta.Observacion) {
    observaciones = `OBSERVACIONES: ${Venta.Observacion}`;
    observacionesSectionHeight =
      ObservacionesSection.getHeight(observaciones) + 17;
    ObservacionesSection.y = pageHeight - observacionesSectionHeight;
  }
  

  const LetrasStyle = new Style(9, "bold");
  const LetrasSection = new Section(doc, 20, 0, LetrasStyle, 60);

  let LetrasSectionHeight;
  let letras;
  if (Venta.Letras) {
    letras = `SON: ${Venta.Letras}`;
    LetrasSectionHeight = LetrasSection.getHeight(letras) + 5;
    observacionesSectionHeight
      ? (LetrasSection.y =
          pageHeight - observacionesSectionHeight - LetrasSectionHeight)
      : (LetrasSection.y = pageHeight - LetrasSectionHeight - imgQRmmHeight + 16);
  }

  const maxHeightFooter = Math.max(
    imgQRmmHeight - 4,
    observacionesSectionHeight || 0,
    totalesTitleSectionHeight,
    totalesMontoHeight,
    LetrasSectionHeight
  );
  if (finalTable + 3 + maxHeightFooter > pageHeight) {
    doc.addPage();
  }
  if (Venta.IdTipoDocumentoSunat !== VALE) {
    doc.addImage(imgQR, "PNG", 82, pageHeight - imgQRmmHeight);
  }
  doc.setFontSize(8);
  doc.setFontType("italic");
  doc.text("PARA CONSULTAR EL DOCUMENTO VISITA WWW.MIFACTURAPERU.COM", pageWidth - 16, pageHeight - 7, "right");
  // const logom = loadImagePublic("/mifacturaperu.png"); 
  // const logoMFP = await logom;
  debugger
  const logom = await loadLogoByRUC('20539952413','mifacturaperu_lite');
  const logoMFP = await logom;

  doc.addImage(logoMFP, "PNG",  pageWidth - 124,  pageHeight - 14, 8, 12); 

  LetrasSection.write(letras);
  observaciones && ObservacionesSection.write(observaciones);
  totalesTittleSection.write(totalesTitle);
  totalesMontoSection.write(totales);

 

  const finalA4 = totalesMontoSection.endY + 4;

  if (Venta.IdTipoDocumentoSunat === VALE) {
    const NoValidoStyle = new Style(10, "bold", 1);

    const NoValidoSection = new Section(doc, 12, finalA4, NoValidoStyle, 80);
    NoValidoSection.write("NO ES UN COMPROBANTE DE PAGO");
  }

  return doc;

}

const printA4 = async (DetallesVenta, Venta)=> {
  const doc = await crearDocPDF(DetallesVenta, Venta)
  doc.autoPrint();
  const bloburl = doc.output("bloburl");

  printBlob(bloburl)
}

export default printA4;
