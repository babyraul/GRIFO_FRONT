import React, { Component } from "react";
import PagosUI from "./PagosUI";

class Pagos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      preventa: {},
      detallePreventa: [],
      IdPreventa: this.props.match.params.IdPreventa,
      Pagos: [],
      TipoComprobante: null,
      Descuento: null,
      Vuelto: null
    };

    this.handleTipoPago = this.handleTipoPago.bind(this);
    this.updateMontoPago = this.updateMontoPago.bind(this);
    this.updateReferenciaPago = this.updateReferenciaPago.bind(this);
    this.handleTipoComprobante = this.handleTipoComprobante.bind(this);
    this.handleDescuento = this.handleDescuento.bind(this);
    this.handleVuelto = this.handleVuelto.bind(this);
  }

  componentDidMount() {
    const IdPreventa = this.state.IdPreventa;
    this.getPreventa(IdPreventa);
    this.getDetallePreventa(IdPreventa);
  }

  async getPreventa(IdPreventa) {
    await fetch(`/api/gestionPreventas/preventa/${IdPreventa}`)
      .then(response => response.json())
      .then(preventa =>
        this.setState({
          preventa: preventa.respuesta[0],
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
    await this.setState({
      TipoComprobante: this.state.preventa.IdTipoDocumentoSunat
    });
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

  handleTipoComprobante(TipoComprobante) {
    this.setState({
      TipoComprobante: TipoComprobante
    });
  }
  handleDescuento(e) {
    this.setState({
      Descuento: e.target.value
    });
  }

  handleVuelto() {

  }

  render() {
    return (
      <div>
        <PagosUI
          {...this.state}
          handleTipoPago={this.handleTipoPago}
          updateMontoPago={this.updateMontoPago}
          updateReferenciaPago={this.updateReferenciaPago}
          handleTipoComprobante={this.handleTipoComprobante}
          handleVuelto={this.handleVuelto}
          handleDescuento={this.handleDescuento}
        />
      </div>
    );
  }
}

export default Pagos;
