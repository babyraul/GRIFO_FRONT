import React, { Component } from "react";
import VerDetallesPresentacionUI from "./VerDetallesPresentacionUI";

class VerDetallesPresentacion extends Component {
  constructor(props) {
    super(props);
    this.state = {
      
      isLoading: false,
      error: null
    };
  }

  render() {
    return <VerDetallesPresentacionUI IdPresentacion={this.props.IdPresentacion}/>;
  }
}

export default VerDetallesPresentacion;
