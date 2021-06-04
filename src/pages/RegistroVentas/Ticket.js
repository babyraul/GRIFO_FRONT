import jsPDF from "jspdf";
import QRCode from "qrcode";
import {Style, Section} from "./ClasesImpresion";
import {VALE} from "../../Global";
import "react-moment";
import moment from "moment";
import {loadLogoByRUC, loadImagePublic} from "../../helpers/funcionesGlobales";
import printBlob from "../../helpers/printBlob";

async function printTicket(DetallesVenta, Venta, extImg = 'png') {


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

    const logoP = loadLogoByRUC(Venta.Ruc, 'logo', extImg);
    const logo = await logoP;
    doc.addImage(logo, "PNG", 25, 1, 30, 19);

    doc.setDrawColor(0, 0, 0);
    doc.line(4, 20, 76, 20);

    const EmpresaTittleStyle = new Style(9, "normal", 1, "center");
    const EmpresaTittleSection = new Section(
        doc,
        10,
        21,
        EmpresaTittleStyle,
        60
    );

    EmpresaTittleSection.write(Venta.Ruc, EmpresaTittleStyle);
    EmpresaTittleSection.write(Venta.Empresa.toUpperCase(), EmpresaTittleStyle);

    const EmpresaDataStyle = new Style(7, "normal", 1, "center");
    const EmpresaDataSection = new Section(
        doc,
        EmpresaTittleSection.x,
        EmpresaTittleSection.y - 2,
        EmpresaDataStyle,
        EmpresaTittleSection.width
    );
    EmpresaDataSection.write(Venta.Direccion.toUpperCase());
    EmpresaDataSection.write(Venta.Sucursal.toUpperCase());
    EmpresaDataSection.write(Venta.DireccionSucursal.toUpperCase());
    if (Venta.TelefonoDos != 0 && Venta.TelefonoTres != 0) {
        EmpresaDataSection.write("TELEFONOS: " + Venta.TelefonoDos + " | " + Venta.TelefonoTres);
    } else if (Venta.TelefonoDos != 0 && Venta.TelefonoTres == 0) {
        EmpresaDataSection.write("TELEFONO: " + Venta.TelefonoDos);
    } else if (Venta.TelefonoDos == 0 && Venta.TelefonoTres != 0) {
        EmpresaDataSection.write("TELEFONO: " + Venta.TelefonoTres);
    }

    doc.line(4, EmpresaDataSection.y - 2, 76, EmpresaDataSection.y - 2);

    /** Comprobante Info**/

    const ComprobanteStyle = new Style(10, "bold", 1, "center");
    const ComprobanteSection = new Section(doc, 10, EmpresaDataSection.y - 1, ComprobanteStyle, 60);

    const ComprobanteSection2 = new Section(
        doc,
        10,
        ComprobanteSection.y + 3.5,
        ComprobanteStyle,
        ComprobanteSection.width
    );

    ComprobanteSection.write(Venta.TipoComprobante.toUpperCase());

    ComprobanteSection2.write(
        Venta.Serie.toUpperCase() + " - " + Venta.NumeroComprobante
    );

    doc.setDrawColor(0, 0, 0);
    doc.line(4, ComprobanteSection.y + 0.5, 76, ComprobanteSection.y + 0.5);


    /** Cliente */

    const negritaStyle = new Style(8, "bold", 1);
    const newLineStyle = new Style(4, "bold");
    const clienteStyle = new Style(8, "normal", 1);
    const clienteSection = new Section(
        doc,
        4,
        ComprobanteSection2.y - 2,
        clienteStyle,
        pageWidth - 6
    );

    clienteSection.write(`${Venta.NombreCaja}`);

    clienteSection.write(`${Venta.NombreEmpleado} ${Venta.ApellidoEmpleado}`);

    clienteSection.write(`FECHA DE EMISIÓN: ${moment(Venta.FechaEmision).format("DD-MM-YYYY HH:mm")}`);

    clienteSection.write(" ", newLineStyle);

    clienteSection.write(
        `RAZÓN SOCIAL: ${Venta.RazonSocial}`,
        negritaStyle
    );

    clienteSection.write(" ", newLineStyle);

    clienteSection.write(`NRO. DOC.: ${Venta.NroTipoDocumento}`, negritaStyle);
    if (Venta.ClienteDireccion) {
        clienteSection.write(" ", newLineStyle);
        clienteSection.write(`DIRECCIÓN: ${Venta.ClienteDireccion}`);
    }

    doc.setDrawColor(0, 0, 0);
    doc.line(4, clienteSection.y - 1, 76, clienteSection.y - 1);

    doc.setDrawColor(0, 0, 0);
    doc.line(4, clienteSection.y + 4.5, 76, clienteSection.y + 4.5);

    /** */

    doc.autoTable({
        body: DetalleVentaFormateado,
        bodyStyles: {
            fontSize: 7,
            fontStyle: "bold"
        },
        headStyles: {fontSize: 6.9},
        startY: clienteSection.y - 2,
        showHead: "firstPage",
        margin: {
            right: 3,
            left: 3,
            bottom: 1
        },
        rowPageBreak: "avoid",
        columnStyles: {
            NombreProductoUnidadPrecio: {columnWidth: 41},
            Cantidad: {columnWidth: 16},
            Importe: {columnWidth: 15, halign: "right"}
        },
        styles: {
            overflow: "linebreak",
            tableWidth: "auto",
            columnWidth: "auto",
            halign: "left"
        },
        columns: [
            {header: "DESCRIPCIÓN", dataKey: "NombreProductoUnidadPrecio"},
            {header: "CANTIDAD", dataKey: "Cantidad"},
            {header: "TOTAL", dataKey: "Importe"}
        ],
        theme: "plain"
    });
    doc.setFontSize(10);
    doc.setFontType("italic");

    let finalTable = doc.autoTable.previous.finalY - 1;
    doc.setDrawColor(0, 0, 0);
    doc.line(4, finalTable, 76, finalTable);

    const totalesStyle = new Style(8, "bold", 1.15, "right");
    const totalesTittleSection = new Section(doc, 23, 0, totalesStyle, 25);

    let totalesTitle = ["TOTAL:  " + `${Venta.Simbolo}`];

    if (Venta.Redondeo > 0) totalesTitle.push("REDONDEO:  " + `${Venta.Simbolo}`)
    if (Venta.Redondeo > 0) totalesTitle.push("T.PAGAR:  " + `${Venta.Simbolo}`)
    if (Venta.DescuentoTotal > 0) totalesTitle.push("DESCUENTO:  " + `${Venta.Simbolo}`)
    if (Venta.Vuelto > 0) totalesTitle.push("VUELTO:  " + `${Venta.Simbolo}`)


    if (Venta.IdTipoDocumentoSunat !== VALE) {
        let ImpuestosTitle = [];

        if (Venta.Gravadas > 0) ImpuestosTitle.push("GRAVADO:  " + `${Venta.Simbolo}`)
        if (Venta.Exoneradas > 0) ImpuestosTitle.push("EXONERADO:  " + `${Venta.Simbolo}`)
        if (Venta.Inafectas > 0) ImpuestosTitle.push("INAFECTO:  " + `${Venta.Simbolo}`)
        if (Venta.Gratuitas > 0) ImpuestosTitle.push("GRATUITO:  " + `${Venta.Simbolo}`)
        if (Venta.IGV > 0) ImpuestosTitle.push("IGV:  " + `${Venta.Simbolo}`)
        if (Venta.ICBPER > 0) ImpuestosTitle.push("ICBPER:  " + `${Venta.Simbolo}`)
        if (Venta.ISC > 0) ImpuestosTitle.push("ISC:  " + `${Venta.Simbolo}`)
        if (Venta.IVAP > 0) ImpuestosTitle.push("IVAP:  " + `${Venta.Simbolo}`)

        totalesTitle = [...ImpuestosTitle, ...totalesTitle];
    }

    totalesTittleSection.y = finalTable + 1;

    totalesTittleSection.write(totalesTitle);

    const totalesMontoSection = new Section(doc, 50, 50, totalesStyle, 25);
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

    let Redondeo =
        "- " + (Venta.Redondeo).toLocaleString("en", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) || "0.00";
    let TotalRedondeo =
        Venta.TotalRedondeo.toLocaleString("en", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) || "0.00";
    let vuelto
    if (Venta.Vuelto > 0) {
        if (Venta.Redondeo > 0) {
            vuelto = (Venta.VueltoRedondeo).toLocaleString("en", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) || "0.00";
        } else {
            vuelto = (Venta.Vuelto).toLocaleString("en", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) || "0.00";
        }
    }
    let descuento =
        Venta.DescuentoTotal.toLocaleString("en", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) || "0.00";


    let totales = [
        `${total}`
    ];

    if (Venta.Redondeo > 0) totales.push(Redondeo)
    if (Venta.Redondeo > 0) totales.push(TotalRedondeo)
    if (Venta.DescuentoTotal > 0) totales.push(descuento)
    if (Venta.Vuelto > 0) totales.push(vuelto)

    if (Venta.IdTipoDocumentoSunat !== VALE) {

        let Impuestos = [];

        if (Venta.Gravadas > 0) Impuestos.push(gravadas)
        if (Venta.Exoneradas > 0) Impuestos.push(exoneradas)
        if (Venta.Inafectas > 0) Impuestos.push(inafectas)
        if (Venta.Gratuitas > 0) Impuestos.push(gratuitas)
        if (Venta.IGV > 0) Impuestos.push(igv)
        if (Venta.ICBPER > 0) Impuestos.push(icbper)
        if (Venta.ISC > 0) Impuestos.push(isc)
        if (Venta.IVAP > 0) Impuestos.push(ivap)


        totales = [...Impuestos, ...totales];
    }

    totalesMontoSection.y = finalTable + 1;

    totalesMontoSection.write(totales);


    const LetrasStyle = new Style(7, "normal", 1);
    const LetrasSection = new Section(
        doc,
        4,
        totalesMontoSection.y + 1,
        LetrasStyle,
        72
    );

    LetrasSection.write(`SON: ${Venta.Letras}`);
    LetrasSection.write(`MODALIDAD DE PAGO: ${Venta.IdModalidadPago}`);
    // LetrasSection.write(` `);
    if (Venta.IdModalidadPago === "CRÉDITO") {
        LetrasSection.write(`CANTIDAD DE DÍAS: ${Venta.CantidadDiasCredito}`)
        LetrasSection.write(`FECHA DE PAGO: ${Venta.FechaPago}`)
    }
    doc.setDrawColor(0, 0, 0);
    doc.line(4, totalesMontoSection.y - 1, 76, totalesMontoSection.y - 1);

    const AliasStyle = new Style(8, "normal", 1);
    const AliasSection = new Section(
        doc,
        22,
        LetrasSection.y + 1,
        AliasStyle,
        40
    );
    doc.setDrawColor(0, 0, 0);
    doc.line(4, LetrasSection.y, 76, LetrasSection.y);

    // AliasSection.write(`ALIAS: ${Venta.Alias.toUpperCase()}`);
    Venta.Alias && AliasSection.write(`${Venta.Alias ? 'ALIAS: ' + Venta.Alias.toUpperCase() : ''} \n ${Venta.Observacion ? 'OBS: ' + Venta.Observacion.toUpperCase() : ''}`);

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

        doc.addImage(imgQR, "PNG", 4, AliasSection.y);
        const logom = loadImagePublic("/mifacturaperu.png");
        const logoMFP = await logom;

        doc.addImage(logoMFP, "PNG", 47, LetrasSection.y + 11, 30, 21);

        const FirmaStyle = new Style(6, "normal", 1);
        const FirmaSection = new Section(
            doc,
            9.5,
            LetrasSection.y + 50,
            FirmaStyle,
            70
        );
        const FirmaSection1 = new Section(
            doc,
            18,
            LetrasSection.y + 54,
            FirmaStyle,
            72
        );

        const FirmaSection2 = new Section(
            doc,
            15,
            LetrasSection.y + 56,
            FirmaStyle,
            60
        );

        const FirmaSection3 = new Section(
            doc,
            24,
            LetrasSection.y + 58,
            FirmaStyle,
            60
        );

        FirmaSection.write(
            `REPRESENTACIÓN IMPRESA DE LA ${Venta.TipoComprobante.toUpperCase()}.`
        );

        FirmaSection1.write(`PARA CONSULTAR EL DOCUMENTO VISITA`);

        FirmaSection2.write(`AUTORIZADO MEDIANTE R.S. Nº 155-2017-SUNAT`);

        FirmaSection3.write(`WWW.MIFACTURAPERU.COM`);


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
    printBlob(doc.output("bloburl"));

    // doc.save(nombreArchivo + ".pdf");
}

export default printTicket;
