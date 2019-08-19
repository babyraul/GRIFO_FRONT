import React, { Component } from "react";
import NewPresentacionUI from "./NewPresentacionUI";

class NewPresentacion extends Component {
  constructor(props) {
    super(props);
    this.state = {
      unidades: [],
      isLoading: false,
      error: null,
    };
    this.handleUnidadChange = this.handleUnidadChange.bind(this);
  }
  componentDidMount() {
    this.getUnidades();
    this.setState({ isLoading: true });
  }
  
  handleUnidadChange(e) {
    this.setState({ idunidad: e.value });
  }
  getUnidades() {
    fetch("/api/productos/unidades")
      .then(response => response.json())
      .then(unidades =>
        this.setState({ unidades: unidades.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  render() {
    return (
      <div>
        <NewPresentacionUI 
        unidades={this.state.unidades}
        IdUnidad={this.state.idunidad}        
        seleccionarunidad={this.handleUnidadChange}        
        />
      </div>
    );
  }
}

export default NewPresentacion;
