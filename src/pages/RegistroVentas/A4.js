import jsPDF from "jspdf";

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
    this.width = width;
    this.height = height;
    this.margin_left = margin_left;
    this.margin_top = margin_top;
    this.margin_right = margin_right;
    this.margin_bottom = margin_bottom;
  }
  write(text, { size, type, lineHeightFactor }) {
    if (text===null) return
    this.doc.setFontSize(size);
    this.doc.setFontType(type);
    this.doc.setLineHeightFactor(lineHeightFactor);
    const lineHeight = lineHeightFactor * this.doc.getTextDimensions(text).h;
    const wrappedText = this.width
      ? this.doc.splitTextToSize(text, this.width)
      : text;
    this.doc.text(wrappedText, this.x, this.y);
    this.y += lineHeight;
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
  };

  async function printA4(DetallesVenta, Venta){

    // chrome://restart
    // --kiosk-printing
    // --disable-print-preview
    //window.print();

    let doc = new jsPDF({});

    let nombreArchivo =
      Venta.Serie + "-" + Venta.NumeroComprobante;

    const logoP = loadImage("/00000000001.png");
    const logo =  await logoP;
    doc.addImage(logo, "JPEG", 20, 10);

    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

    /** Empresa Info**/
    const EmpresaTittleStyle = new Style(10, "bold", 1.5);
    const EmpresaTittleSection = new Section(doc, 145, 40, 60);

    EmpresaTittleSection.write(
      Venta.Empresa.toUpperCase(),
      EmpresaTittleStyle
    );

    const EmpresaDataStyle = new Style(8, "normal", 1.5);
    const EmpresaDataSection = new Section(doc, 145, 44, 60);

    EmpresaDataSection.write(
      Venta.Direccion.toUpperCase(),
      EmpresaDataStyle
    );
    EmpresaDataSection.write(
      Venta.Sucursal.toUpperCase(),
      EmpresaDataStyle
    );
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
      Venta.Serie.toUpperCase() +
        " - " +
        Venta.NumeroComprobante,
      145,
      26
    );

    /** Cliente */

    const clienteStyle = new Style(8, "normal", 1.5);
    const clienteSection = new Section(doc, 20, 40, 120);


    clienteSection.write(
      `FECHA DE EMISIÓN: ${Venta.FechaEmision}`,
      clienteStyle
    );
    clienteSection.write(
      `DNI / RUC: ${Venta.NroTipoDocumento}`,
      clienteStyle
    );
    clienteSection.write(
      `NOMBRE / RAZÓN SOCIAL: ${Venta.RazonSocial}`,
      clienteStyle
    );
    if(Venta.ClienteDireccion){
    clienteSection.write(`DIRECCIÓN: ${Venta.ClienteDireccion}`, clienteStyle);
    }
    /** */

    /** TOTALES**/

    const totalesStyle = new Style(10, "bold");
    const totalesTittleSection = new Section(doc, 125, 255);

    totalesTittleSection.write(`GRAVADAS:`, totalesStyle);
    totalesTittleSection.write(`EXONERADAS:`, totalesStyle);
    totalesTittleSection.write(`INAFECTAS:`, totalesStyle);
    totalesTittleSection.write(`IGV:`, totalesStyle);
    totalesTittleSection.write(`ICBPER:`, totalesStyle);
    totalesTittleSection.write(`DESCUENTO:`, totalesStyle);
    totalesTittleSection.write(`TOTAL:`, totalesStyle);
    totalesTittleSection.write(`VUELTO:`, totalesStyle);

    let gravadas =
      Venta.Gravadas || Venta.Gravadas != 0
        ? Venta.Gravadas
        : "0.00";
    let exoneradas =
      Venta.Exoneradas || Venta.Exoneradas != 0
        ? Venta.Exoneradas
        : "0.00";
    let inafectas =
      Venta.Inafectas || Venta.Inafectas != 0
        ? Venta.Inafectas
        : "0.00";
    let igv =
      Venta.IGV || Venta.IGV != 0
        ? Venta.IGV
        : "0.00";
    let icbper =
      Venta.ICBPER || Venta.ICBPER != 0
        ? Venta.ICBPER
        : "0.00";
    let total =
      Venta.Total || Venta.Total != 0
        ? Venta.Total
        : "0.00";
    let vuelto =
      Venta.Vuelto || Venta.Vuelto != 0
        ? Venta.Vuelto
        : "0.00";
    let descuento = Venta.DescuentoTotal
      ? Venta.DescuentoTotal
      : "0.00";

    const totalesMontoSection = new Section(doc, 160, 255);

    totalesMontoSection.write(
      `${Venta.Simbolo} ${gravadas}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${Venta.Simbolo} ${exoneradas}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${Venta.Simbolo} ${inafectas}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${Venta.Simbolo} ${igv}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${Venta.Simbolo} ${icbper}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${Venta.Simbolo} ${descuento}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${Venta.Simbolo} ${total}`,
      totalesStyle
    );
    totalesMontoSection.write(
      `${Venta.Simbolo} ${vuelto}`,
      totalesStyle
    );

    /***/

    const ObservacionesStyle = new Style(9, "normal");
    const ObservacionesSection = new Section(doc, 20, 255, 60);

    if (Venta.Observacion) {
      ObservacionesSection.write(
        `Observaciones: ${Venta.Observacion}`,
        ObservacionesStyle
      );
    }

    doc.setFontSize(8);
    doc.autoTable({
      body: DetallesVenta,
      bodyStyles: { fontSize: 7 },
      headStyles: { fontSize: 8 },
      startY: 60,
      columns: [
        { header: "ITEM", dataKey: "Indice" },
        { header: "CÓDIGO", dataKey: "Codigo" },
        { header: "PRODUCTO", dataKey: "NombreProducto" },
        { header: "PRESENTACIÓN", dataKey: "NombrePresentacion" },
        { header: "CANTIDAD", dataKey: "Cantidad" },
        { header: "MEDIDA", dataKey: "Unidad" },
        { header: "PRECIO", dataKey: "PrecioVenta" },
        { header: "IMPORTE", dataKey: "Importe" }
      ],
      theme: "plain"
    });
    doc.setFontSize(10);
    doc.setFontType("italic");
    doc.text("Contatrib ERP", pageWidth - 16, pageHeight - 7, "right");

    //window.open(doc.output('bloburl'), '_blank')
    //doc.output('dataurlnewwindow');

    // window.open(doc.output('datauristring'));

    //doc.output('dataurlnewwindow');
    //window.open(doc.output('bloburl'), '_blank');
    doc.autoPrint();
    window.open(doc.output("bloburl"), "_blank");

    doc.save(nombreArchivo + ".pdf");
  
  
}

export default printA4;
