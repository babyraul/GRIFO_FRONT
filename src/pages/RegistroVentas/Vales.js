import React, { Component } from "react";
import ValesUI from "./ValesUI";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import jsPDF from "jspdf";

class Vales extends Component {
  constructor(props) {
    super(props);
    this.state = {
      vales: [],
      IdVale: null
    };

    this.getVales = this.getVales.bind(this);
    this.handleVerVale = this.handleVerVale.bind(this);
    this.handleSavePDF = this.handleSavePDF.bind(this);
  }
  
  componentDidMount() {
    this.getVales(this.state.FechaVales);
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

  getVales() {

    fetch(`/api/vales/pendientes`)
      .then(response => response.json())
      .then(vales =>
        this.setState({
          vales: vales.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  handleVerVale(IdVale) {
    return () => {
       this.props.history.push(`/vales/get/${IdVale}`)
      }
  }

  handleSavePDF() {
    let doc = new jsPDF({
    });
    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    doc.setFontSize(14);
    doc.text("REPORTE DE VALES", 85, 10);
    doc.autoTable({
      body: this.state.vales,
      columns:[
        {header: 'Fecha', dataKey: 'FechaEmision'},
        {header: 'Tipo Comprobante', dataKey: 'TipoComprobante'},
        {header: 'Serie', dataKey: 'Serie'},
        {header: 'Numero', dataKey: 'NumeroComprobante'},
        {header: 'Moneda', dataKey: 'Abreviatura'},
        {header: 'Total', dataKey: 'Total'}
      ]
    });
    doc.setFontSize(10);
    doc.setFontType("italic");
    doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");

    doc.save("reporte_vales.pdf");
  }
  render() {
    return (
      <>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Vales"
          child="Gestión"
        />
        <ValesUI 
        {...this.state}        
        formatDate = {this.formatDate} 
        handleVerVale={this.handleVerVale}
        pdfViewer={this.handleSavePDF}
        />
      </>
    );
  }
}

export default Vales;
