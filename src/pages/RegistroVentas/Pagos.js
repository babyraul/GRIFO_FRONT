import React, { Component } from "react";
import PagosUI from "./PagosUI";

class Pagos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      preventa: {},
      detallePreventa: [],
      IdPreventa: this.props.match.params.IdPreventa,
      Pagos: []
    };

    this.handleTipoPago = this.handleTipoPago.bind(this);
    this.updateMontoPago = this.updateMontoPago.bind(this);
    this.updateReferenciaPago = this.updateReferenciaPago.bind(this);
  }

  componentDidMount() {
    const IdPreventa = this.state.IdPreventa;
    this.getPreventa(IdPreventa);
    this.getDetallePreventa(IdPreventa);
  }

  getPreventa(IdPreventa) {
    fetch(`/api/gestionPreventas/preventa/${IdPreventa}`)
      .then(response => response.json())
      .then(preventa =>
        this.setState({
          preventa: preventa.respuesta[0],
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getDetallePreventa(IdPreventa) {
    fetch(`/api/gestionPreventas/detallepreventa/${IdPreventa}`)
      .then(response => response.json())
      .then(detallePreventa =>
        this.setState({
          detallePreventa: detallePreventa.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }
  handleTipoPago(IdTipoPago) {
    return () => this.addDetallePago(IdTipoPago);
  }

  addDetallePago(IdTipoPago) {
    this.setState({
      Pagos: [
        ...this.state.Pagos,
        {
          IdTipoPago,
          Monto: null,
          Referencia: null
        }
      ]
    });
  }

  updateMontoPago(Index, Monto) {
    let Pagos = [...this.state.Pagos];
    Pagos[Index].Monto = Monto;
    this.setState({
      Pagos: Pagos
    });
  }
  updateReferenciaPago(Index, Referencia) {
    let Pagos = [...this.state.Pagos];
    Pagos[Index].Referencia = Referencia;
    this.setState({
      Pagos: Pagos
    });
  }

  render() {
    return (
      <div>
        <PagosUI 
        {...this.state} 
        handleTipoPago={this.handleTipoPago}
        updateMontoPago={this.updateMontoPago}
        updateReferenciaPago={this.updateReferenciaPago}
        />
      </div>
    );
  }
}

export default Pagos;
