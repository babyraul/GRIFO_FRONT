import React, { Component } from "react";
import GestionPreventasUI from "./GestionPreventasUI";
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-clipboard-52.png";

class GestionPreventas extends Component {
  constructor(props) {
    super(props);
    this.state = {
      preventas: [],
      FechaPreventas: new Date(),
      IdPreventa: null
    };

    this.handleProcesaPreventa = this.handleProcesaPreventa.bind(this);
    this.handleOnDeletePreventa = this.handleOnDeletePreventa.bind(this);
  }
  componentDidMount() {
    this.getPreventas(this.state.FechaPreventas);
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
  getPreventas(FechaPreventas) {
    var FechaPreventas = this.formatDate(FechaPreventas);

    fetch(`/api/gestionPreventas/preventas/list/${FechaPreventas}`)
      .then(response => response.json())
      .then(preventas =>
        this.setState({
          preventas: preventas.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

   handleProcesaPreventa(IdPreventa) {
    return () => {
       this.props.history.push(`/pagos/${IdPreventa}`)
      }
  }


  handleOnDeletePreventa() {}

  render() {
    return (
      <div>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Preventas"
          child="Gestión"
        />
        <GestionPreventasUI
          {...this.state}
          handleProcesaPreventa={this.handleProcesaPreventa}
          handleOnDeletePreventa={this.handleOnDeletePreventa}
          formatDate = {this.formatDate}
        />
      </div>
    );
  }
}

export default GestionPreventas;
