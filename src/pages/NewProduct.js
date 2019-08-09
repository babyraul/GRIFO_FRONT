import React, { Component } from "react";
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-add-property-501white.png";
import NewProductUI from "./NewProductUI";
import PageError from "../componentes/PageError";
import PageLoading from "../componentes/PageLoading";

class NewProduct extends Component {
  constructor(props) {
    super(props);
    this.state = {
      segmentos: [],
      unidades: [],
      tipoexistencia: [],
      afectacion: [],
      isLoading: false,
      error: null
    }
  }

  componentDidMount() {    
    this.getSegmentos()
    this.getUnidades()
    this.getTipoExistencia()
    this.getTipoAfectacion()
    this.setState({ isLoading: true });
  }

  getSegmentos() {
    fetch("/api/productos/segmentos")
      .then(response => response.json())
      .then(segmentos => this.setState({ segmentos: segmentos.respuesta, isLoading: false }))
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getUnidades() {
    fetch("/api/productos/unidades")
      .then(response => response.json())
      .then(unidades => this.setState({ unidades: unidades.respuesta, isLoading: false }))
      .catch(error => this.setState({ error, isLoading: false }));
  }
  getTipoExistencia() {
    fetch("/api/productos/tipoexistencias")
      .then(response => response.json())
      .then(tipoexistencia => this.setState({ tipoexistencia: tipoexistencia.respuesta, isLoading: false }))
      .catch(error => this.setState({ error, isLoading: false }));
  }
  getTipoAfectacion() {
    fetch("/api/productos/afectacion")
      .then(response => response.json())
      .then(afectacion => this.setState({ afectacion: afectacion.respuesta, isLoading: false }))
      .catch(error => this.setState({ error, isLoading: false }));
  }

  render() {
    const { isLoading, error } = this.setState;
    if (isLoading) {
      return <PageLoading />;
    }
    if (error) {
      return <PageError error={this.statement.error} />;
    }
    return (
      <div>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Productos"
          child="Nuevo"
        />
        <div className="container">
          <NewProductUI 
          segmentos={this.state.segmentos}
          unidades={this.state.unidades}
          tipoexistencia={this.state.tipoexistencia}
          tipoafectacion={this.state.afectacion}
          />
        </div>
      </div>
    );
  }
}

export default NewProduct;
