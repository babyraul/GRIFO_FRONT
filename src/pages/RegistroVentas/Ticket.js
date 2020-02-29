import jsPDF from "jspdf";
import QRCode from "qrcode";
import { Style, Section } from "./ClasesImpresion";
import { VALE } from "../../Global";
import "react-moment";
import moment from "moment";
import {loadLogoByRUC,loadImagePublic} from "../../helpers/funcionesGlobales";
import print from "../../helpers/print";

// const loadLogoImage = async(url) => {
//   const response = await fetch(`/api/empresas/Logos/traer/${url}`);
//   const data = response
//   return new Promise(resolve => {
//     let img = new Image();
//     img.onload = () => resolve(img);
//     img.crossOrigin = "anonymous";
//     // img.style.height = "40px";
//     // img.style.width = "40px";
//     console.log("getLogos ",data)
//     img.src = data.url
//   });
// }

// function loadImage(url) {
//   return new Promise(resolve => {
//     let img = new Image();
//     img.onload = () => resolve(img);
//     img.crossOrigin = "anonymous";
//     //img.style.height = "20px";
//     //img.style.width = "40px";
//     img.src = url;
//     console.log(img);
//   });
// }

async function printTicket(DetallesVenta, Venta) {
  // chrome://restart
  // --kiosk-printing
  // --disable-print-preview
  // window.print();

  const DetalleVentaFormateado = DetallesVenta.map(producto => {
    return {
      ...producto,
      PrecioVenta: producto.PrecioVenta.toLocaleString("en", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }),
      Importe: producto.Importe.toLocaleString("en", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    };
  });

  const mmPageSize = [80, 3276];
  const ptPageSize = mmPageSize.map(coord => coord * 2.83465);

  var doc = new jsPDF({
    orientation: "potrait",
    unit: "mm",
    format: ptPageSize
  });

  let nombreArchivo = Venta.Serie + "-" + Venta.NumeroComprobante;

  const pageHeight =
    doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
  const pageWidth =
    doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

  const logoP = loadLogoByRUC(Venta.Ruc);
  const logo = await logoP;
  doc.addImage(logo, "PNG", 20, 1, 40, 40);

  doc.setDrawColor(0, 0, 0);
  doc.line(4, 30, 76, 30);

  const ComprobanteStyle = new Style(10, "bold", 1);

  const ComprobanteSection = new Section(doc, 24, 35, ComprobanteStyle, 55);

  const ComprobanteSection2 = new Section(
    doc,
    28,
    ComprobanteSection.y + 4,
    ComprobanteStyle,
    ComprobanteSection.width
  );

  ComprobanteSection.write(Venta.TipoComprobante.toUpperCase());

  ComprobanteSection2.write(
    Venta.Serie.toUpperCase() + " - " + Venta.NumeroComprobante
  );

  doc.setDrawColor(0, 0, 0);
  doc.line(4, ComprobanteSection.y + 2.5, 76, ComprobanteSection.y + 2.5);

  /** Empresa Info**/

  const EmpresaTittleStyle = new Style(9, "normal", 1);
  const EmpresaTittleSection = new Section(
    doc,
    4,
    ComprobanteSection2.y + 3.2,
    EmpresaTittleStyle,
    ComprobanteSection.width
  );

  EmpresaTittleSection.write(Venta.Ruc, EmpresaTittleStyle);
  EmpresaTittleSection.write(Venta.Empresa.toUpperCase(), EmpresaTittleStyle);

  const EmpresaDataStyle = new Style(7, "normal", 1);
  const EmpresaDataSection = new Section(
    doc,
    EmpresaTittleSection.x,
    EmpresaTittleSection.y,
    EmpresaDataStyle,
    EmpresaTittleSection.width
  );
  EmpresaDataSection.write(Venta.Direccion.toUpperCase());
  EmpresaDataSection.write(Venta.Sucursal.toUpperCase());

  /** Cliente */

  const clienteStyle = new Style(8, "normal", 1);
  const clienteSection = new Section(
    doc,
    EmpresaDataSection.x,
    EmpresaDataSection.y + 4,
    clienteStyle,
    EmpresaDataSection.width
  );

  clienteSection.write(`FECHA DE EMISIÓN: ${moment(Venta.FechaEmision).format("DD-MM-YYYY")}`);

  clienteSection.write(
    `NOMBRE CLIENTE / RAZÓN SOCIAL: ${Venta.RazonSocial}`,
    clienteStyle
  );
  clienteSection.write(`DNI / RUC: ${Venta.NroTipoDocumento}`);
  if (Venta.ClienteDireccion) {
    clienteSection.write(`DIRECCIÓN: ${Venta.ClienteDireccion}`);
  }

  doc.setDrawColor(0, 0, 0);
  doc.line(4, clienteSection.y, 76, clienteSection.y);

  doc.setDrawColor(0, 0, 0);
  doc.line(4, clienteSection.y + 5.5, 76, clienteSection.y + 5.5);

  /** */

  doc.autoTable({
    body: DetalleVentaFormateado,
    bodyStyles: {
      fontSize: 7,
      fontStyle: "bold"
    },
    headStyles: { fontSize: 6.9 },
    startY: clienteSection.y,
    showHead: "firstPage",
    margin: {
      right: 4,
      left: 4,
      bottom: 4
    },
    rowPageBreak: "avoid",
    columnStyles: {
      NombreProducto: { columnWidth: 41 },
      Cantidad: { columnWidth: 16 },
      PrecioVenta: { columnWidth: 15, halign: "right" }
    },
    styles: {
      overflow: "linebreak",
      tableWidth: "auto",
      columnWidth: "auto",
      halign: "left"
    },
    columns: [
      { header: "DESCRIPCIÓN", dataKey: "NombreProducto" },
      { header: "CANTIDAD", dataKey: "Cantidad" },
      { header: "PRECIO", dataKey: "PrecioVenta" }
    ],
    theme: "plain"
  });
  doc.setFontSize(10);
  doc.setFontType("italic");

  let finalTable = doc.autoTable.previous.finalY;
  doc.setDrawColor(0, 0, 0);
  doc.line(4, finalTable, 76, finalTable);

  const totalesStyle = new Style(8, "bold", 1.15, "right");
  const totalesTittleSection = new Section(doc, 23, 0, totalesStyle, 25);

  let totalesTitle = ["TOTAL:  "  + `${Venta.Simbolo}`];

  if (Venta.DescuentoTotal > 0)  totalesTitle.push("DESCUENTO:  " + `${Venta.Simbolo}`)
  if (Venta.Vuelto > 0)  totalesTitle.push("VUELTO:  "  + `${Venta.Simbolo}`)


  if (Venta.IdTipoDocumentoSunat !== VALE) {
    let ImpuestosTitle = [];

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

  totalesTittleSection.y = finalTable + 4;

  totalesTittleSection.write(totalesTitle);

  const totalesMontoSection = new Section(doc, 50, 0, totalesStyle, 25);
  let gravadas =
    Venta.Gravadas.toLocaleString("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) || "0.00";
  let exoneradas =
    Venta.Exoneradas.toLocaleString("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) || "0.00";
  let inafectas =
    Venta.Inafectas.toLocaleString("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) || "0.00";
    let gratuitas =
      Venta.Gratuitas.toLocaleString("en", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }) || "0.00";
  let igv =
    Venta.IGV.toLocaleString("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) || "0.00";
  let icbper =
    Venta.ICBPER.toLocaleString("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) || "0.00";
    let isc =
      Venta.ISC.toLocaleString("en", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }) || "0.00";
      let ivap =
        Venta.IVAP.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) || "0.00";
  let total =
    Venta.Total.toLocaleString("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) || "0.00";
  let vuelto =
    Venta.Vuelto.toLocaleString("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) || "0.00";
  let descuento =
    Venta.DescuentoTotal.toLocaleString("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) || "0.00";

   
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

  totalesMontoSection.y = finalTable + 4;

  totalesMontoSection.write(totales);

  const LetrasStyle = new Style(7, "normal", 1);
  const LetrasSection = new Section(
    doc,
    4,
    totalesMontoSection.y + 4,
    LetrasStyle,
    72
  );

  LetrasSection.write(`SON: ${Venta.Letras}`);

  doc.setDrawColor(0, 0, 0);
  doc.line(4, totalesMontoSection.y, 76, totalesMontoSection.y);

  const AliasStyle = new Style(8, "normal", 1);
  const AliasSection = new Section(
    doc,
    22,
    LetrasSection.y + 4,
    AliasStyle,
    40
  );
  doc.setDrawColor(0, 0, 0);
  doc.line(4, LetrasSection.y, 76, LetrasSection.y);

  Venta.Alias && AliasSection.write(`ALIAS: ${Venta.Alias.toUpperCase()}`);

  if (Venta.IdTipoDocumentoSunat !== VALE) {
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
    const imgQR = await loadImagePublic(QR);

    doc.addImage(imgQR, "PNG", 18, AliasSection.y + 1);

    const FirmaStyle = new Style(6, "normal", 1);
    const FirmaSection = new Section(
      doc,
      12,
      LetrasSection.y + 55,
      FirmaStyle,
      60
    );
    const FirmaSection1 = new Section(
      doc,
      18,
      LetrasSection.y + 58,
      FirmaStyle,
      72
    );

    const FirmaSection2 = new Section(
      doc,
      15,
      LetrasSection.y + 64,
      FirmaStyle,
      60
    );

    const FirmaSection3 = new Section(
      doc,
      24,
      LetrasSection.y + 61,
      FirmaStyle,
      60
    );

    FirmaSection.write(
      `REPRESENTACIÓN IMPRESA DE LA ${Venta.TipoComprobante.toUpperCase()}.`
    );

    FirmaSection1.write(`PARA CONSULTAR EL DOCUMENTO VISITA`);

    FirmaSection2.write(`AUTOTIZADO MEDIANTE R.S. Nº 155-2017-SUNAT`);

    FirmaSection3.write(`WWW.MIFACTURAPERU.COM`);

  const logom = loadImagePublic("/mifacturaperu.png"); 
  const logoMFP = await logom;

  doc.addImage(logoMFP, "PNG", 32, LetrasSection.y + 67, 17, 20); 
  
  }

  const finalTicket = AliasSection.y + 1.5;


  if (Venta.IdTipoDocumentoSunat === VALE) {
    const NoValidoStyle = new Style(9, "bold", 1);

    const NoValidoSection = new Section(
      doc,
      12,
      finalTicket,
      NoValidoStyle,
      60
    );

    NoValidoSection.write(`NO ES UN COMPROBANTE DE PAGO`);
  } 

  doc.autoPrint();
  print(doc.output("bloburl"));

  // doc.save(nombreArchivo + ".pdf");
}

export default printTicket;
