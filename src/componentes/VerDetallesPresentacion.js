import React, { Component } from "react";
import VerDetallesPresentacionUI from "./VerDetallesPresentacionUI";
import PageError from "../componentes/PageError";
import PageLoading from "../componentes/PageLoading";

class VerDetallesPresentacion extends Component {
  constructor(props) {
    super(props);
    this.state = {
      
      isLoading: false,
      error: null
    };
  }

  render() {
    const { isLoading, error } = this.state;
    if (isLoading) {
      return <PageLoading />;
    }
    if (error) {
      return <PageError error={this.state.error} />;
    }
  }
}

export default VerDetallesPresentacion;
