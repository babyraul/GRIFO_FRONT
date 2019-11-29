import React, { Component } from "react";
import RegistrosVentasUI from "./RegistrosVentasUI";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import jsPDF from "jspdf";

class RegistrosVentas extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ventas: [],
      IdRegistroVentas: null
    };
    this.getVentas = this.getVentas.bind(this);
    this.handleVerVenta = this.handleVerVenta.bind(this);
    this.handleSavePDF = this.handleSavePDF.bind(this);
  }
  componentDidMount() {
    this.getVentas();
  }
  
  formatDate(date) {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    return [year, month, day].join("-");
  }

  async getVentas() {
    await fetch("/api/ventas/lista")
      .then(response => response.json())
      .then(ventas =>
        this.setState({ ventas: ventas.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  handleVerVenta(IdRegistroVentas) {
    return () => {
       this.props.history.push(`/detalleregistroventas/${IdRegistroVentas}`)
      }
  }
  handleSavePDF() {
    let doc = new jsPDF({
      orientation: "landscape"
    });
    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    doc.setFontSize(14);
    doc.text("REPORTE DE VENTAS", 115, 10);
    doc.autoTable({
      body: this.state.ventas,
      columns:[
        {header: 'Fecha', dataKey: 'FechaEmision'},
        {header: 'Tipo Comprobante', dataKey: 'TipoComprobante'},
        {header: 'Serie', dataKey: 'Serie'},
        {header: 'Numero', dataKey: 'NumeroComprobante'},
        {header: 'Moneda', dataKey: 'Abreviatura'},
        {header: 'Total', dataKey: 'Total'},
        {header: 'Gravadas', dataKey: 'Gravadas'},
        {header: 'Exoneradas', dataKey: 'Exoneradas'},
        {header: 'Inafectas', dataKey: 'Inafectas'},
        {header: 'IGV', dataKey: 'IGV'},
        {header: 'ICBPER', dataKey: 'ICBPER'},
        {header: 'Descuento', dataKey: 'DescuentoTotal'}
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
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Ventas"
          child="Lista"
        />
        <div>
          <RegistrosVentasUI 
          {...this.state}
          formatDate={this.formatDate}
          handleVerVenta={this.handleVerVenta}
          pdfViewer={this.handleSavePDF}
           />
        </div>
      </>
    );
  }
}

export default RegistrosVentas;
