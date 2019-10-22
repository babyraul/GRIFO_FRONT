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
  }
  componentDidMount() {
    this.getVentas();
  }

  async getVentas() {
    await fetch("/api/ventas/lista")
      .then(response => response.json())
      .then(ventas =>
        this.setState({ ventas: ventas.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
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
          <RegistrosVentasUI {...this.state} />
        </div>
      </>
    );
  }
}

export default RegistrosVentas;
