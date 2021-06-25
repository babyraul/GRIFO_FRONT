import jsPDF from "jspdf";
import {loadLogoByRUC} from "../../helpers/funcionesGlobales";
import {Section, Style} from "../../pages/RegistroVentas/ClasesImpresion";
import {decimalAdjust, TIPO_MOV_CAJA} from "../../Global";

export const handleSavePDF = async (data) => {
    await this.TraerInfoPDF();
    /* Info Tamaño Ticket */
    const mmPageSize = [80, 3276];

    const ptPageSize = mmPageSize.map(coord => coord * 2.83465);
    var doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: ptPageSize
    });

    let nombreArchivo = `${this.ToDay()}` + "-" + `${this.state.dataPdf[0][0][0].NombreCaja}`; //Nombre del archivo (fecha + nombre caja)
    //

    const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    const pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();

    const logoP = loadLogoByRUC(this.state.dataPdf[0][0][0].Ruc, 'logo', this.state.extImg);
    const logo = await logoP;
    doc.addImage(logo, "JPEG", 9, 5, 60, 18);


    const ComprobanteStyle = new Style(10, "bold", 1.3, 'center');
    const ComprobanteSection = new Section(
        doc,
        3,
        26,
        ComprobanteStyle,
        74,
        null,
        1
    );

    ComprobanteSection.write(["CIERRE DE CAJA".toUpperCase(), `${this.state.dataPdf[0][0][0].NombreCaja}`.toUpperCase()]); //mostrar dos string en el mismo write
    ComprobanteSection.drawBorder(false, true);

    /** Empresa Info**/

    const EmpresaTittleStyle = new Style(9, "normal", 1);
    const EmpresaTittleSection = new Section(
        doc,
        4,
        ComprobanteSection.endY + 3.2,
        EmpresaTittleStyle,
        ComprobanteSection.width
    );

    EmpresaTittleSection.write(`${this.state.dataPdf[0][0][0].Ruc}`);
    EmpresaTittleSection.write(`${this.state.dataPdf[0][0][0].RazonSocial}`.toUpperCase());

    const EmpresaDataStyle = new Style(7, "normal", 1);
    const EmpresaDataSection = new Section(
        doc,
        EmpresaTittleSection.x,
        EmpresaTittleSection.endY + 3.2,
        EmpresaDataStyle,
        EmpresaTittleSection.width
    );
    EmpresaDataSection.write(`${this.state.dataPdf[0][0][0].Direccion}`.toUpperCase());
    EmpresaDataSection.write(`${this.state.dataPdf[0][0][0].Nombre}`.toUpperCase());

    const usuarioStyle = new Style(8, "normal", 1);
    const usuarioSection = new Section(
        doc,
        EmpresaDataSection.x,
        EmpresaDataSection.endY + 4,
        usuarioStyle,
        EmpresaDataSection.width
    );

    usuarioSection.write(`FECHA DE EMISIÓN: ${this.ToDay()}`);
    usuarioSection.write(`USUARIO: ${this.state.dataPdf[0][0][0].Usuario}`);
    usuarioSection.write(`EMPLEADO: ${this.state.dataPdf[0][0][0].nomEmpleado}`);
    usuarioSection.write(` `);

    const MontosStyle = new Style(10, "bold", 1.3, 'center');
    const MontosSection = new Section(
        doc,
        3,
        usuarioSection.endY + 2,
        MontosStyle,
        pageWidth - 6,
        null,
        1
    );

    MontosSection.write(`            TIPO                             MONTO`);
    MontosSection.drawBorder(false, true);

    const TipoMontoNumberStyle = new Style(9, "normal", 1, 'right');
    const TipoMontoNumberSection = new Section(
        doc,
        4,
        MontosSection.endY + 4,
        TipoMontoNumberStyle,
        MontosSection.width
    );

    const TipoMontoTextoStyle = new Style(9, "normal", 1, 'left');
    const TipoMontoTextoSection = new Section(
        doc,
        4,
        MontosSection.endY + 4,
        TipoMontoTextoStyle,
        MontosSection.width
    );

    let TOTAL = this.state.MontoFinalEfectivoSistema + this.state.MontoFinalTarjetaMasterCardSistema +
        this.state.MontoFinalTarjetaVisaSistema + this.state.MontoFinalTarjetaAmericanSistema +
        this.state.MontoFinalOtraTarjetaSistema + this.state.MontoFinalCreditoSistema;


    TipoMontoTextoSection.write(`${this.state.MontoFinalEfectivoSistema !== 0 ? "Ventas Efectivo            " + this.state.dataPdf[0][0][0].Simbolo : ''}`); //Ventas Efectivo -> Contienen TODAS las ventas realizadas (Incluyendo las anuladas) para levar el contro TOTAL de ventas realizadas (indiferente de si se anularon o no)           ${this.state.dataPdf[0][0][0].Simbolo}
    TipoMontoNumberSection.write(`${this.state.MontoFinalEfectivoSistema !== 0 ? (this.state.MontoFinalEfectivoSistema) : ''}`);

    TipoMontoTextoSection.write(`${this.state.MontoFinalTarjetaMasterCardSistema !== 0 ? "T. MasterCard              " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    TipoMontoNumberSection.write(`${this.state.MontoFinalTarjetaMasterCardSistema !== 0 ? (this.state.MontoFinalTarjetaMasterCardSistema) : ''}`);

    TipoMontoTextoSection.write(`${this.state.MontoFinalTarjetaVisaSistema !== 0 ? "T. Visa                          " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    TipoMontoNumberSection.write(`${this.state.MontoFinalTarjetaVisaSistema !== 0 ? (this.state.MontoFinalTarjetaVisaSistema) : ''}`);

    TipoMontoTextoSection.write(`${this.state.MontoFinalTarjetaAmericanSistema !== 0 ? "T. American                  " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    TipoMontoNumberSection.write(`${this.state.MontoFinalTarjetaAmericanSistema !== 0 ? (this.state.MontoFinalTarjetaAmericanSistema) : ''}`);

    TipoMontoTextoSection.write(`${this.state.MontoFinalOtraTarjetaSistema !== 0 ? "Otra Tarjeta                  " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    TipoMontoNumberSection.write(`${this.state.MontoFinalOtraTarjetaSistema !== 0 ? (this.state.MontoFinalOtraTarjetaSistema) : ''}`);

    TipoMontoTextoSection.write(` `);
    TipoMontoNumberSection.write(` `);

    let ventasContado = this.state.MontoFinalEfectivoSistema + this.state.MontoFinalTarjetaMasterCardSistema +
        this.state.MontoFinalTarjetaVisaSistema + this.state.MontoFinalTarjetaAmericanSistema +
        this.state.MontoFinalOtraTarjetaSistema;

    TipoMontoTextoSection.write(`${ventasContado !== 0 ? "Ventas Contado           " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    TipoMontoNumberSection.write(`${ventasContado !== 0 ? (ventasContado) : ''}`);


    TipoMontoTextoSection.write(`${this.state.MontoFinalCreditoSistema !== 0 ? "Ventas Crédito             " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    TipoMontoNumberSection.write(`${this.state.MontoFinalCreditoSistema !== 0 ? (this.state.MontoFinalCreditoSistema) : ''}`);

    TipoMontoTextoSection.write(` `);
    TipoMontoNumberSection.write(` `);


    TipoMontoTextoSection.write(`${TOTAL !== 0 ? "TOTAL VENTAS          " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    TipoMontoNumberSection.write(`${TOTAL !== 0 ? (TOTAL) : ''}`);


    const TotalStyle = new Style(8, "normal", 1);
    const TotalSection = new Section(
        doc,
        4,
        TipoMontoNumberSection.endY + 1,
        TotalStyle,
        TipoMontoNumberSection.width
    );


    TotalSection.write(`${TOTAL !== 0 ? "SON " + this.NumeroALetras(decimalAdjust('floor', TOTAL - 2)) : ''}`);


    const EfectivoEnCajaStyle = new Style(10, "bold", 1, 'center');
    const EfectivoEnCajaSection = new Section(
        doc,
        3,
        TotalSection.endY + 4,
        EfectivoEnCajaStyle,
        pageWidth - 6,
        null,
        1
    );

    EfectivoEnCajaSection.write("MONTO EN CAJA");
    EfectivoEnCajaSection.drawBorder(false, true);


    const DatosTextoStyle = new Style(9, "normal", 1, "left");
    const DatosTextoSection = new Section(
        doc,
        4,
        EfectivoEnCajaSection.endY + 4,
        DatosTextoStyle,
        EfectivoEnCajaSection.width
    );

    const DatosNumberStyle = new Style(9, "normal", 1, "right");
    const DatosNumberSection = new Section(
        doc,
        4,
        EfectivoEnCajaSection.endY + 4,
        DatosNumberStyle,
        EfectivoEnCajaSection.width
    );


    const totalSalidas = this.state.totales.salidas;
    const totalEntradas = this.state.totales.entradas;

    DatosTextoSection.write(`${this.state.MontoInicial !== 0 ? "Monto Inicial                 " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DatosNumberSection.write(`${this.state.MontoInicial !== 0 ? (this.state.MontoInicial) : ''}`);

    DatosTextoSection.write(`${totalEntradas !== 0 ? "Entradas                       " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DatosNumberSection.write(`${totalEntradas !== 0 ? (totalEntradas) : ''}`);

    DatosTextoSection.write(`${totalSalidas !== 0 ? "Salidas                          " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DatosNumberSection.write(`${totalSalidas !== 0 ? (totalSalidas) : ''}`);


    DatosTextoSection.write(` `);
    DatosNumberSection.write(` `);

    let efectivoCaja = this.state.MontoInicial + totalEntradas - totalSalidas;

    DatosTextoSection.write(`${efectivoCaja !== 0 ? "EFECTIVO EN CAJA   " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DatosNumberSection.write(`${efectivoCaja !== 0 ? (efectivoCaja) : ''}`);


    const MFisicoTitleStyle = new Style(10, "bold", 1, 'center');
    const MFisicoTitleSection = new Section(
        doc,
        3,
        DatosNumberSection.endY + 4,
        MFisicoTitleStyle,
        pageWidth - 6,
        null,
        1
    );

    MFisicoTitleSection.write("   FISICO CAJA");
    MFisicoTitleSection.drawBorder(false, true);


    const MFisicoTextoStyle = new Style(9, "normal", 1, "left");
    const MFisicoTextoSection = new Section(
        doc,
        4,
        MFisicoTitleSection.endY + 4,
        MFisicoTextoStyle,
        MFisicoTitleSection.width
    );

    const MFisicoNumberStyle = new Style(9, "normal", 1, "right");
    const MFisicoNumberSection = new Section(
        doc,
        4,
        MFisicoTitleSection.endY + 4,
        MFisicoNumberStyle,
        MFisicoTitleSection.width
    );

    let MontoTotalFisico = this.state.MontoFinalEfectivoFisico + this.state.MontoFinalTarjetaMasterCardFisico +
        this.state.MontoFinalTarjetaVisaFisico + this.state.MontoFinalTarjetaAmericanFisico +
        this.state.MontoFinalOtraTarjetaFisico;

    let MontoTotalSistema = this.state.MontoFinalEfectivoSistema + this.state.MontoFinalTarjetaMasterCardSistema +
        this.state.MontoFinalTarjetaVisaSistema + this.state.MontoFinalTarjetaAmericanSistema +
        this.state.MontoFinalOtraTarjetaSistema + this.state.MontoFinalCreditoSistema


    MFisicoTextoSection.write(`${this.state.MontoFinalEfectivoFisico !== 0 ? "Arqueo(Efec.EnCaja)  " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    MFisicoNumberSection.write(`${this.state.MontoFinalEfectivoFisico !== 0 ? (this.state.MontoFinalEfectivoFisico) : ''}`);

    MFisicoTextoSection.write(`${this.state.MontoFinalTarjetaMasterCardFisico !== 0 ? "T. Mastercard              " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    MFisicoNumberSection.write(`${this.state.MontoFinalTarjetaMasterCardFisico !== 0 ? (this.state.MontoFinalTarjetaMasterCardFisico) : ''}`);

    MFisicoTextoSection.write(`${this.state.MontoFinalTarjetaVisaFisico !== 0 ? "T. Visa                         " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    MFisicoNumberSection.write(`${this.state.MontoFinalTarjetaVisaFisico !== 0 ? (this.state.MontoFinalTarjetaVisaFisico) : ''}`);

    MFisicoTextoSection.write(`${this.state.MontoFinalTarjetaAmericanFisico !== 0 ? "T. American                 " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    MFisicoNumberSection.write(`${this.state.MontoFinalTarjetaAmericanFisico !== 0 ? (this.state.MontoFinalTarjetaAmericanFisico) : ''}`);

    MFisicoTextoSection.write(`${this.state.MontoFinalOtraTarjetaFisico !== 0 ? "Otra Tarjeta                 " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    MFisicoNumberSection.write(`${this.state.MontoFinalOtraTarjetaFisico !== 0 ? (this.state.MontoFinalOtraTarjetaFisico) : ''}`);

    const DiferenciaTitleStyle = new Style(10, "bold", 1, 'center');
    const DiferenciaTitleSection = new Section(
        doc,
        3,
        MFisicoNumberSection.endY + 4,
        DiferenciaTitleStyle,
        pageWidth - 6,
        null,
        1
    );

    DiferenciaTitleSection.write("     DIFERENCIA ");
    DiferenciaTitleSection.write("SISTEMA - FISICO");
    DiferenciaTitleSection.drawBorder(false, true);


    const DiferenciaTextoStyle = new Style(9, "normal", 1, "left");
    const DiferenciaTextoSection = new Section(
        doc,
        4,
        DiferenciaTitleSection.endY + 4,
        DiferenciaTextoStyle,
        DiferenciaTitleSection.width
    );
    const DiferenciaNumberStyle = new Style(9, "normal", 1, "right");
    const DiferenciaNumberSection = new Section(
        doc,
        4,
        DiferenciaTitleSection.endY + 4,
        DiferenciaNumberStyle,
        DiferenciaTitleSection.width
    );


    DiferenciaTextoSection.write(`${MontoTotalSistema !== 0 ? "M. TOTAL SISTEMA  " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DiferenciaNumberSection.write(`${MontoTotalSistema !== 0 ? (MontoTotalSistema) : ''}`);

    DiferenciaTextoSection.write(`${MontoTotalFisico !== 0 ? "M. TOTAL FISICO     " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DiferenciaNumberSection.write(`${MontoTotalFisico !== 0 ? (MontoTotalFisico) : ''}`);

    DiferenciaTextoSection.write(`${efectivoCaja !== 0 ? "Efectivo                      " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DiferenciaNumberSection.write(`${efectivoCaja !== 0 ? (efectivoCaja) : ''}`);

    DiferenciaTextoSection.write(`${(this.state.MontoFinalTarjetaMasterCardSistema - this.state.MontoFinalTarjetaMasterCardFisico) !== 0 ? "T. Mastercard             " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DiferenciaNumberSection.write(`${(this.state.MontoFinalTarjetaMasterCardSistema - this.state.MontoFinalTarjetaMasterCardFisico) !== 0 ? (this.state.MontoFinalTarjetaMasterCardSistema - this.state.MontoFinalTarjetaMasterCardFisico) : ''}`);

    DiferenciaTextoSection.write(`${(this.state.MontoFinalTarjetaVisaSistema - this.state.MontoFinalTarjetaVisaFisico) !== 0 ? "T. Visa                        " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DiferenciaNumberSection.write(`${(this.state.MontoFinalTarjetaVisaSistema - this.state.MontoFinalTarjetaVisaFisico) !== 0 ? (this.state.MontoFinalTarjetaVisaSistema - this.state.MontoFinalTarjetaVisaFisico) : ''}`);

    DiferenciaTextoSection.write(`${(this.state.MontoFinalTarjetaAmericanSistema - this.state.MontoFinalTarjetaAmericanFisico) !== 0 ? "T. American                " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DiferenciaNumberSection.write(`${(this.state.MontoFinalTarjetaAmericanSistema - this.state.MontoFinalTarjetaAmericanFisico) !== 0 ? (this.state.MontoFinalTarjetaAmericanSistema - this.state.MontoFinalTarjetaAmericanFisico) : ''}`);

    DiferenciaTextoSection.write(`${(this.state.MontoFinalOtraTarjetaSistema - this.state.MontoFinalOtraTarjetaFisico) !== 0 ? "Otra Tarjeta                " + this.state.dataPdf[0][0][0].Simbolo : ''}`);
    DiferenciaNumberSection.write(`${(this.state.MontoFinalOtraTarjetaSistema - this.state.MontoFinalOtraTarjetaFisico) !== 0 ? (this.state.MontoFinalOtraTarjetaSistema - this.state.MontoFinalOtraTarjetaFisico) : ''}`);

    const RedondeoTitleStyle = new Style(10, "bold", 1, 'center');
    const RedondeoTitleSection = new Section(
        doc,
        3,
        DiferenciaTextoSection.endY + 4,
        RedondeoTitleStyle,
        pageWidth - 6,
        null,
        1
    );

    RedondeoTitleSection.write("REDONDEOS DEL TURNO");
    RedondeoTitleSection.drawBorder(false, true);

    const RedondeoTextoStyle = new Style(9, "normal", 1, "left");
    const RedondeoTextoSection = new Section(
        doc,
        4,
        RedondeoTitleSection.endY + 4,
        RedondeoTextoStyle,
        RedondeoTitleSection.width
    );

    RedondeoTextoSection.write(`Redondeo Comprobante Aceptados: ${this.state.redondeoRVAceptados}`);
    RedondeoTextoSection.write(`Redondeo Comprobante Anulados:  ${this.state.redondeoRVAnulados}`);

    const CorrelativosTitleStyle = new Style(10, "bold", 1, 'center');
    const CorrelativosTitleSection = new Section(
        doc,
        3,
        RedondeoTextoSection.endY + 4,
        CorrelativosTitleStyle,
        pageWidth - 6,
        null,
        1
    );

    CorrelativosTitleSection.write("COMPROBANTES EMITIDOS");
    CorrelativosTitleSection.drawBorder(false, true);

    const CorrelativosStyle = new Style(9, "normal", 1);
    const CorrelativosSection = new Section(
        doc,
        4,
        CorrelativosTitleSection.endY + 4,
        CorrelativosStyle,
        CorrelativosTitleSection.width
    );

    if (this.state.dataPdf[0][1].length !== 0) {
        this.state.dataPdf[0][1].map((obj) => {
            CorrelativosSection.write(`${obj.Descripcion}`);
            CorrelativosSection.write(`                     ${obj.Serie} ${obj.Primero} - ${obj.Ultimo}`);
        })
    }
    if (this.state.dataPdf[0][2].length !== 0) {
        this.state.dataPdf[0][2].map((obj) => {
            CorrelativosSection.write(`${obj.Descripcion}`);
            CorrelativosSection.write(`                     ${obj.Serie} ${obj.Primero} - ${obj.Ultimo}`);
        })
    }


    const comprobantesAnuladosTitleStyle = new Style(10, "bold", 1, 'center');
    const comprobantesAnuladosTitleSection = new Section(
        doc,
        3,
        CorrelativosSection.endY + 4,
        comprobantesAnuladosTitleStyle,
        pageWidth - 6,
        null,
        1
    );

    comprobantesAnuladosTitleSection.write("INFO. COMPROBANTES ANULADOS");
    comprobantesAnuladosTitleSection.drawBorder(false, true);

    const compAnuladosStyle = new Style(9, "normal", 1);
    const compAnuladosSection = new Section(
        doc,
        4,
        comprobantesAnuladosTitleSection.endY + 4,
        compAnuladosStyle,
        comprobantesAnuladosTitleSection.width
    );

    const movsCajasAnulados = this.state.data.movCajas.filter(m => m.Tipo === TIPO_MOV_CAJA.SALIDA && m.Observacion.includes("Anulación del comprobante"));
    movsCajasAnulados.forEach(m => compAnuladosSection.write(`${m.Observacion}: ${m.Monto} S./`))

    let sum = 0;
    movsCajasAnulados.forEach(m => sum += m.Monto);
    compAnuladosSection.write(`Monto Total de comprobantes anulados: ${sum} S./`)

    doc.autoPrint(); //Imprimir
    window.open(doc.output("bloburl"), "_blank");

    doc.save(nombreArchivo + ".pdf");
}
