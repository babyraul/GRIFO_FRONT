import jsPDF from "jspdf";
import QRCode from "qrcode";

class Style {
  constructor(size, type, lineHeightFactor = 1.15) {
    this.size = size;
    this.type = type;
    this.lineHeightFactor = lineHeightFactor;
  }
}

class Section {
  constructor(
    doc,
    x,
    y,
    style,
    width = null,
    height = null,
    margin_left = 0,
    margin_top = margin_left,
    margin_right = margin_left,
    margin_bottom = margin_top
  ) {
    this.doc = doc;
    this.x = x;
    this.y = y;
    this.endX = x + width;
    this.endY = y + height;
    this.style = style;
    this.width = width;
    this.height = height;
    this.margin_left = margin_left;
    this.margin_top = margin_top;
    this.margin_right = margin_right;
    this.margin_bottom = margin_bottom;
  }
  write(text) {
    if (text === null) return;
    const { size, type, lineHeightFactor } = this.style
    this.doc.setFontSize(size);
    this.doc.setFontType(type);
    this.doc.setLineHeightFactor(lineHeightFactor);
    const lineHeight = lineHeightFactor * this.doc.getTextDimensions(text).h;
    const wrappedText = this.width
      ? this.doc.splitTextToSize(text, this.width)
      : [text];
    this.doc.text(wrappedText, this.x, this.y);
    this.y += lineHeight * wrappedText.length;
  }
  getHeight(){
    const lineHeight = this.style.lineHeightFactor * this.doc.getTextDimensions('T').h;
    return this.y - lineHeight;
  }
}
function loadImage(url) {
  return new Promise(resolve => {
    let img = new Image();
    img.onload = () => resolve(img);
    img.crossOrigin = "anonymous";
    // img.style.height = "40px";
    // img.style.width = "40px";
    img.src = url;
    console.log(img);
  });
}

async function printA4(DetallesVenta, Venta) {
  // chrome://restart
  // --kiosk-printing
  // --disable-print-preview
  //window.print();

  let doc = new jsPDF({});

  let nombreArchivo = Venta.Serie + "-" + Venta.NumeroComprobante;

  const logoP = loadImage("/00000000001.png");
  const logo = await logoP;
  doc.addImage(logo, "JPEG", 20, 10, 80, 20);

  var pageHeight =
    doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
  var pageWidth =
    doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

  /** Empresa Info**/
  const EmpresaTittleStyle = new Style(10, "bold", 1.5);
  const EmpresaTittleSection = new Section(doc, 130, 40, EmpresaTittleStyle, 60);

  EmpresaTittleSection.write(Venta.Empresa.toUpperCase(), EmpresaTittleStyle);

  const EmpresaDataStyle = new Style(8, "normal", 1.5);
  //   const EmpresaDataSection = new Section(doc, 145, 44, 60);
  const EmpresaDataSection = new Section(doc, EmpresaTittleSection.x, EmpresaTittleSection.y, EmpresaDataStyle, EmpresaTittleSection.width);
  EmpresaDataSection.write(Venta.Direccion.toUpperCase());
  EmpresaDataSection.write(Venta.Sucursal.toUpperCase());
  /** **/

  doc.setFontSize(12);
  doc.setFontType("normal");
  doc.text(Venta.Ruc, 145, 16);

  doc.setFontSize(12);
  doc.setFontType("bold");
  doc.text(Venta.TipoComprobante.toUpperCase(), 145, 21);

  doc.setFontType("bold");
  doc.setFontSize(14);
  doc.text(
    Venta.Serie.toUpperCase() + " - " + Venta.NumeroComprobante,
    145,
    26
  );

  /** Cliente */

  const clienteStyle = new Style(8, "normal", 1.5);
  const clienteSection = new Section(doc, 20, 40, clienteStyle, EmpresaTittleSection.x - 20);

  clienteSection.write(`FECHA DE EMISIÓN: ${Venta.FechaEmision}`);
  clienteSection.write(`DNI / RUC: ${Venta.NroTipoDocumento}`);
  clienteSection.write(
    `NOMBRE / RAZÓN SOCIAL: ${Venta.RazonSocial}`,
    clienteStyle
  );
  if (Venta.ClienteDireccion) {
    clienteSection.write(`DIRECCIÓN: ${Venta.ClienteDireccion}`);
  }
  /** */
const startYTabla = Math.max(EmpresaDataSection.y,clienteSection.y)
  doc.setFontSize(8);  
  doc.autoTable({
    body: DetallesVenta,
    bodyStyles: { fontSize: 7 },
    headStyles: { fontSize: 8 },
    startY: startYTabla,
    margin: {
      right:10,
      left:10,
      bottom:10
    },
    columnStyles: {
      NombreProducto: { columnWidth: 60 }
    },
    styles: {
      overflow: "linebreak",
      lineWidth: 0.1,
      tableWidth: "auto",
      columnWidth: "auto",
      halign: 'center',
    },
    PageBreak: "avoid",
    columns: [
      { header: "ITEM", dataKey: "Indice" },
      { header: "CÓDIGO", dataKey: "Codigo" },
      { header: "PRODUCTO", dataKey: "NombreProducto" },
      { header: "CANTIDAD", dataKey: "Cantidad" },
      { header: "MEDIDA", dataKey: "Unidad" },
      { header: "PRECIO", dataKey: "PrecioVenta" },
      { header: "IMPORTE", dataKey: "Importe" }
    ],
    theme: "plain"
  });
  
  let finalTable = doc.autoTable.previous.finalY
  doc.setFontSize(10);
  doc.setFontType("italic");
  doc.text("Contatrib ERP", pageWidth - 16, pageHeight - 7, "right");
  
  /** CREACIÓN DEL QR **/
  try {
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
        Venta.FechaEmision +
        "|" +
        Venta.CodigoDocumentoCliente +
        "|" +
        Venta.NroTipoDocumento +
        "|"
    );
    doc.addImage(QR, "PNG", 82, finalTable + 3);
  } catch (err) {
    console.error(err);
  }

  /** TOTALES**/

  const totalesStyle = new Style(10, "bold");
  const totalesTittleSection = new Section(doc, 130, finalTable + 10, totalesStyle);

  totalesTittleSection.write(`GRAVADAS:`);
  totalesTittleSection.write(`EXONERADAS:`);
  totalesTittleSection.write(`INAFECTAS:`);
  totalesTittleSection.write(`IGV:`);
  totalesTittleSection.write(`ICBPER:`);
  totalesTittleSection.write(`DESCUENTO:`);
  totalesTittleSection.write(`TOTAL:`);
  totalesTittleSection.write(`VUELTO:`);

  let gravadas =
    Venta.Gravadas || Venta.Gravadas != 0 ? Venta.Gravadas : "0.00";
  let exoneradas =
    Venta.Exoneradas || Venta.Exoneradas != 0 ? Venta.Exoneradas : "0.00";
  let inafectas =
    Venta.Inafectas || Venta.Inafectas != 0 ? Venta.Inafectas : "0.00";
  let igv = Venta.IGV || Venta.IGV != 0 ? Venta.IGV : "0.00";
  let icbper = Venta.ICBPER || Venta.ICBPER != 0 ? Venta.ICBPER : "0.00";
  let total = Venta.Total || Venta.Total != 0 ? Venta.Total : "0.00";
  let vuelto = Venta.Vuelto || Venta.Vuelto != 0 ? Venta.Vuelto : "0.00";
  let descuento = Venta.DescuentoTotal ? Venta.DescuentoTotal : "0.00";

  const totalesMontoSection = new Section(doc, 160, finalTable+10, totalesStyle);

  totalesMontoSection.write(`${Venta.Simbolo} ${gravadas}`);
  totalesMontoSection.write(`${Venta.Simbolo} ${exoneradas}`);
  totalesMontoSection.write(`${Venta.Simbolo} ${inafectas}`);
  totalesMontoSection.write(`${Venta.Simbolo} ${igv}`);
  totalesMontoSection.write(`${Venta.Simbolo} ${icbper}`);
  totalesMontoSection.write(`${Venta.Simbolo} ${descuento}`);
  totalesMontoSection.write(`${Venta.Simbolo} ${total}`);
  totalesMontoSection.write(`${Venta.Simbolo} ${vuelto}`);

  /***/

  const ObservacionesStyle = new Style(9, "normal");
  const ObservacionesSection = new Section(doc, 20, finalTable + 10, ObservacionesStyle, 60);

  if (Venta.Observacion) {
    ObservacionesSection.write(
      `Observaciones: ${Venta.Observacion}`      
    );
  }

  doc.autoPrint();
  window.open(doc.output("bloburl"), "_blank");

  doc.save(nombreArchivo + ".pdf");
}

export default printA4;
