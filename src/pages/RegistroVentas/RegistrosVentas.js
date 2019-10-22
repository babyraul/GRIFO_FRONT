import React, { Component } from "react";
import RegistrosVentasUI from "./RegistrosVentasUI";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";

class RegistrosVentas extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ventas: [],
      IdRegistroVentas: null
    };
    this.getVentas = this.getVentas.bind(this);
    this.handleVerVenta = this.handleVerVenta.bind(this);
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

  render() {
    return (
      <>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Registro de Ventas"
          child="Lista"
        />
        <div>
          <RegistrosVentasUI 
          {...this.state}
          formatDate={this.formatDate}
          handleVerVenta={this.handleVerVenta}
           />
        </div>
      </>
    );
  }
}

export default RegistrosVentas;
