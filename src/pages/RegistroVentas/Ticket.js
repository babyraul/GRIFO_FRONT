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
    this.width = width;
    this.height = height;
    this.margin_left = margin_left;
    this.margin_top = margin_top;
    this.margin_right = margin_right;
    this.margin_bottom = margin_bottom;
  }
  write(text, { size, type, lineHeightFactor }) {
    if (text === null) return;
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

async function printTicket(DetallesVenta, Venta) {
  // chrome://restart
  // --kiosk-printing
  // --disable-print-preview
  //window.print();

  const mmPageSize = [80, 3276]
  const ptPageSize = mmPageSize.map(coord => coord*2.83465)

  var doc = new jsPDF({
    orientation: 'potrait',
    unit: 'mm',
    format: ptPageSize
  })

  let nombreArchivo = Venta.Serie + "-" + Venta.NumeroComprobante;

  const logoP = loadImage("/00000000001.png");
  const logo = await logoP;
  doc.addImage(logo, "JPEG", 13, 10, 55, 0);
  

  /** */

  doc.setFontSize(8);
  doc.autoTable({
    body: DetallesVenta,
    bodyStyles: { fontSize: 5 },
    headStyles: { fontSize: 5 },
    startY: 40,
    showHead: 'firstPage',
    margin: {
      right:3,
      left:3,
      bottom:3
    },
    rowPageBreak: "avoid",
    columnStyles: {
      NombreProducto: { columnWidth: 44 },
      Cantidad: { columnWidth: 15 },
      PrecioVenta: { columnWidth: 15 }
    },
    styles: {
      overflow: "linebreak",
      tableWidth: "auto",
      columnWidth: "auto",
      halign: 'left',
    },
    columns: [
      { header: "PRODUCTO", dataKey: "NombreProducto" },
      { header: "CANTIDAD", dataKey: "Cantidad" },
      { header: "PRECIO", dataKey: "PrecioVenta" },
    ],
    theme: "plain"
  });
  doc.setFontSize(10);
  doc.setFontType("italic");

  let finalTable = doc.autoTable.previous.finalY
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
    
    doc.addImage(QR, "PNG", 20, finalTable );
  } catch (err) {
    console.error(err);
  }




  
  doc.autoPrint();
  window.open(doc.output("bloburl"), "_blank");

  doc.save(nombreArchivo + ".pdf");
}

export default printTicket;
