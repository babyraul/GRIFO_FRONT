import React, { Component } from "react";
import RegistrosVentasUI from "./RegistrosVentasUI";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import jsPDF from "jspdf";
import swal from "sweetalert";

class RegistrosVentas extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ventas: [],
      IdRegistroVentas: null,
      ple: null,
      Mes: null,
      Year: null,
      Ruc: null,
      reportePLE: null,
      xmlresponse: null
    };
    this.getVentas = this.getVentas.bind(this);
    this.handleVerVenta = this.handleVerVenta.bind(this);
    this.handleSavePDF = this.handleSavePDF.bind(this);
    this.exportTxtPLE = this.exportTxtPLE.bind(this);
    this.getRUC = this.getRUC.bind(this);
    this.downloadPLE = this.downloadPLE.bind(this);
    this.handleMonthPickerChange = this.handleMonthPickerChange.bind(this);
    this.handleEnviarVenta = this.handleEnviarVenta.bind(this);
    this.handleMasReportesVentas = this.handleMasReportesVentas.bind(this);
  }
  
  componentDidMount() {
    const Fecha = new Date();
    this.getReportePLE(Fecha.getMonth(), Fecha.getFullYear());
    this.getVentas(Fecha.getMonth(), Fecha.getFullYear());
    this.setState({
      Mes: Fecha.getMonth(),
      Year: Fecha.getFullYear()
    });
    
    this.getRUC();
  }

  async getVentas(Mes,Year) {
    await fetch(`/api/ventas/lista/${Mes + 1}/${Year}`)
      .then(response => response.json())
      .then(ventas =>
        this.setState({ ventas: ventas.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  async getPLE(Mes, Year) {
    try {
      const response = await fetch(`/api/ventas/ple/${Mes}/${Year}`);
      const ple = await response.json();
      this.setState({ ple: ple.respuesta, isLoading: false });
      return ple;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getReportePLE(Mes, Year) {
    try {
      const response = await fetch(
        `/api/ventas/ple/reporte/${Mes + 1}/${Year}`
      );
      const reportePLE = await response.json();
      this.setState({ reportePLE: reportePLE.respuesta, isLoading: false });
      return reportePLE;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getRUC() {
    try {
      const response = await fetch(`/api/ventas/ruc`);
      const Ruc = await response.json();
      this.setState({ Ruc: Ruc.respuesta[0].Ruc, isLoading: false });
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  downloadPLE(filename, text) {
    var element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(text)
    );
    element.setAttribute("download", filename);

    element.style.display = "none";
    document.body.appendChild(element);

    element.click();

    document.body.removeChild(element);
  }

  async exportTxtPLE() {
    const Mes = this.state.Mes + 1;
    const Year = this.state.Year;

    const ple = await this.getPLE(Mes, Year);

    if (ple.respuesta.length > 0) {
      const pleFixed = ple.respuesta.map(ple => ple.PLE).join("\n");

      /** CREANDO EL NOMBRE DEL ARCHIVO CON LA NOMENCLATURA EXIGIDA EN LA SUNAT **************/
      /** DOCUMENTACIÓN SE ENCUENTRA EN PAGINA DE SUNAT: NOMENCLATURA DE LIBROS ELECTRÓNICOS**/

      const IDFIJO = "LE";
      const RUC = this.state.Ruc;
      const YEAR = this.state.Year;
      let MES = (this.state.Mes + 1).toString();
      MES = MES.padStart(2, "0");
      console.log(MES);
      const DIA = "00";
      const IDLIBRO = "140100";
      const CODOPORTUNIDAD = "00";
      const IDOPERACIONES = 1;
      const IDCONTENIDO = 1;
      const MONEDA = 1;
      const IDPLEFIJO = 1;

      const nomenclaturaPLE =
        IDFIJO +
        RUC +
        YEAR +
        MES +
        DIA +
        IDLIBRO +
        CODOPORTUNIDAD +
        IDOPERACIONES +
        IDCONTENIDO +
        MONEDA +
        IDPLEFIJO;

      this.downloadPLE(nomenclaturaPLE, pleFixed);
    } else {
      swal(
        "ERROR",
        "NO EXISTE REGISTRO DE VENTAS EN LA FECHA SELECCIONADA",
        "error"
      );
    }
  }
  async handleMonthPickerChange(maskedValue, selectedYear, selectedMonth) {
    this.setState({
      Year: selectedYear,
      Mes: selectedMonth
    });
    await this.getReportePLE(selectedMonth, selectedYear);
    await this.getVentas(selectedMonth, selectedYear);
  }

  handleVerVenta(IdRegistroVentas) {
    return () => {
      this.props.history.push(`/detalleregistroventas/${IdRegistroVentas}`);
    };
  }

  handleEnviarVenta(IdRegistroVentas) {
    return () => {
       this.sendxml(IdRegistroVentas);
    };
  }

 async sendxml(IdRegistroVentas){
    try {
      const response = await fetch(`/api/configFactElectronica/ce/${IdRegistroVentas}`);
      const xmlresponse = await response.json();
      this.setState({ xmlresponse: xmlresponse.respuesta, isLoading: false });
      return xmlresponse;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  handleMasReportesVentas(){
    this.props.history.push("/registrosventas/reportes")
  }

  handleSavePDF() {
    const mmPageSize = [700, 450];
    const ptPageSize = mmPageSize.map(coord => coord * 2.83465);

    let doc = new jsPDF({
      orientation: "landscape",
      format: ptPageSize
    });
    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    doc.setFontSize(14);
    doc.text("REPORTE DE VENTAS", 115, 10);
    doc.autoTable({
      body: this.state.reportePLE,
      theme: "grid",
      columnStyles: {
        text: {
          cellWidth: "wrap",
          overflow: "linebreak",
          halign: "right",
          valign: "middle"
        },
        CodigoUnicoOperacion: {
          cellWidth: 25,
          halign: "right",
          valign: "middle",
          overflow: "linebreak"
        },
        FechaEmision: {
          cellWidth: 25,
          halign: "right",
          valign: "middle",
          overflow: "linebreak"
        },
        FechaVencimiento: {
          cellWidth: 28,
          halign: "right",
          valign: "middle",
          overflow: "linebreak"
        },
        TipoComprobante: {
          cellWidth: 20,
          halign: "right"
        },
        Serie: {
          cellWidth: 20,
          halign: "right"
        },
        NumeroComprobante: {
          cellWidth: 20,
          halign: "right"
        },
        TipoDocumentoCliente: {
          cellWidth: 20,
          halign: "right"
        },
        NroTipoDocumentoCliente: {
          cellWidth: 30,
          halign: "right"
        },
        RazonSocial: {
          cellWidth: 80,
          halign: "right"
        },
        Exportacion: {
          cellWidth: 30,
          halign: "right"
        },
        Gravadas: {
          cellWidth: 30,
          halign: "right"
        },
        Exoneradas: {
          cellWidth: 30,
          halign: "right"
        },
        Inafectas: {
          cellWidth: 30,
          halign: "right"
        },
        ISC: {
          cellWidth: 30,
          halign: "right"
        },
        IGV: {
          cellWidth: 30,
          halign: "right"
        },
        ICBPER: {
          cellWidth: 30,
          halign: "right"
        },
        Total: {
          cellWidth: 30,
          halign: "right"
        },
        TipoCambio: {
          cellWidth: 30,
          halign: "right"
        },
        FechaComprobanteModificado: {
          cellWidth: 30,
          halign: "right"
        },
        CodigoTipoComprobanteModificado: {
          cellWidth: 20,
          halign: "right"
        },
        SerieComprobanteModificado: {
          cellWidth: 20,
          halign: "right"
        },
        NumeroComprobanteModificado: {
          cellWidth: 30,
          halign: "right"
        },
      },
      columns: [
        { header: "CUO", dataKey: "CodigoUnicoOperacion" },
        { header: "EMISIÓN", dataKey: "FechaEmision" },
        { header: "VENCIMIENTO", dataKey: "FechaVencimiento" },
        { header: "TIPO COMPROB.", dataKey: "TipoComprobante" },
        { header: "SERIE", dataKey: "Serie" },
        { header: "NÚMERO", dataKey: "NumeroComprobante" },
        { header: "TIPO CLIENTE", dataKey: "TipoDocumentoCliente" },
        {
          header: "NRO. DOCUMENTO",
          dataKey: "NroTipoDocumentoCliente"
        },
        { header: "RAZÓN SOCIAL", dataKey: "RazonSocial" },
        { header: "EXPORTACIÓN", dataKey: "Exportacion" },
        { header: "GRAVADAS", dataKey: "Gravadas" },
        { header: "EXONERADAS", dataKey: "Exoneradas" },
        { header: "INAFECTAS", dataKey: "Inafectas" },
        { header: "ISC", dataKey: "ISC" },
        { header: "IGV", dataKey: "IGV" },
        { header: "ICBPER", dataKey: "ICBPER" },
        { header: "TOTAL", dataKey: "Total" },
        { header: "TIPO CAMBIO", dataKey: "TipoCambio" },
        {
          header: "FECHA COMPROBANTE MODIFICADO",
          dataKey: "FechaComprobanteModificado"
        },
        {
          header: "CODIGO",
          dataKey: "CodigoTipoComprobanteModificado"
        },
        {
          header: "SERIE",
          dataKey: "SerieComprobanteModificado"
        },
        {
          header: "NUMERO",
          dataKey: "NumeroComprobanteModificado"
        }
      ]
    });
    doc.setFontSize(10);
    doc.setFontType("italic");
    doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");

    doc.save("reporte_ventas.pdf");
  }

  render() {
    return (
      <>
        {/* <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Ventas"
          child="Lista"
        /> */}
        <div>
          <RegistrosVentasUI
            {...this.state}
            handleVerVenta={this.handleVerVenta}
            pdfViewer={this.handleSavePDF}
            txtPLE={this.exportTxtPLE}
            handleMonthPickerChange={this.handleMonthPickerChange}
            handleEnviarVenta={this.handleEnviarVenta}
            handleMasReportesVentas={this.handleMasReportesVentas}
          />
        </div>
      </>
    );
  }
}

export default RegistrosVentas;
