import React, { Component } from "react";
import GestionPreventasUI from "./GestionPreventasUI";
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-clipboard-52.png";
import swal from "sweetalert";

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

    fetch(`/api/gestionpreventas/preventas/list/${FechaPreventas}`)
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


  handleOnDeletePreventa(IdPreventa) {
    return async () => {
      const willDelete = await swal({
        title: "¿Está seguro?",
        text: "¿Desea borrar ésta preventa?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
        closeOnClickOutside: false
      });

      if (willDelete) {
        await this.deletePreventa(IdPreventa);
      }

    };
  }


  async deletePreventa(IdPreventa) {
    await fetch(`/api/gestionpreventas/delete/${IdPreventa}`, {
      method: "POST",
      body: JSON.stringify({
        IdPreventa: IdPreventa
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
      .then(data => {
        this.setState({ isLoading: false });
        return data;
      })
      .then(response => response.json())
      .then(responseData => {
        this.setState({ respuestaDeletePreventa: responseData.respuesta });
        if (this.state.respuestaDeletePreventa === true) {
          swal(
            "¡Borrada!",
            "¡La Preventa ha sido borrada satisfactoriamente!",
            "success"
          );
        }
      })
      .catch(error => this.setState({ error, isLoading: false }));
    await this.getPreventas(this.state.FechaPreventas);
  }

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
