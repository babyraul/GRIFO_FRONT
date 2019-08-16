import React, { Component } from "react";
import PresentacionesUI from "./PresentacionesUI";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-clipboard-52.png";
import PageError from "../componentes/PageError";
import PageLoading from "../componentes/PageLoading";

import Header from "../componentes/Header";

class Presentaciones extends Component {
  constructor(props) {
    super(props);
    this.state = {
      presentaciones: [],
      idempresa: 1, // Pendiente pasar parámetro de empresa
      isLoading: false,
      error: null
    };
  }

  componentDidMount() {
    const IdProducto = this.props.match.params.IdProducto;
    this.getPresentaciones(IdProducto);
    this.setState({ isLoading: true });
  }
  getPresentaciones(IdProducto) {
    fetch(`/api/productos/presentaciones/${IdProducto}`)
      .then(response => response.json())
      .then(presentaciones =>
        this.setState({
          presentaciones: presentaciones.respuesta,
          isLoading: false
        })
      )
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
          parent="Presentaciones"
          child="Lista"
        />
        <PresentacionesUI data={this.state.presentaciones}/>
      </div>
    );
  }
}

export default Presentaciones;
