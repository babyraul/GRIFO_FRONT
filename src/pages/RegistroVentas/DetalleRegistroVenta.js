import React, { Component } from "react";

class DetalleRegistroVenta extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Venta: [],
      isLoading: null,
      error: null,
      Pagos: []
    };
    this.getVenta = this.getVenta.bind(this);
    this.getVentaJSX = this.getVentaJSX.bind(this);
    this.getPagos = this.getPagos.bind(this);
  }
  componentDidMount() {
    this.getVenta();
    this.getPagos();
  }

  getVenta(IdRegistroVenta) {
    var IdRegistroVenta = this.props.match.params.IdRegistroVenta;

    fetch(`/api/ventas/get/${IdRegistroVenta}`)
      .then(response => response.json())
      .then(Venta =>
        this.setState({
          Venta: Venta.respuesta[0],
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getVentaJSX(venta) {
    if (venta) {
      return (
        <div className="card">
          <card key={venta.IdRegistroVenta} className="card-body">
            <p>VENTA</p>
            <p>Fecha: {venta.FechaEmision}</p>          
            <p>Cliente RUC: {venta.NroTipoDocumento}</p>
            <p>Cliente Razón Social: {venta.RazonSocial}</p>
            <p>Sucursal: {venta.Sucursal}</p>
            <p>Estado: {venta.Estado}</p>
            <p>Tipo Comprobante: {venta.TipoComprobante}</p>
            <p>Serie: {venta.Serie}</p>
            <p>NumeroComprobante: {venta.NumeroComprobante}</p>
            <p>Moneda: {venta.Abreviatura}</p>
            <p>Gravadas: {venta.Gravadas}</p>
            <p>Exoneradas: {venta.Exoneradas}</p>
            <p>Inafectas: {venta.Inafectas}</p>
            <p>IGV: {venta.IGV}</p>
            <p>ICBPER: {venta.ICBPER}</p>
            <p>Total: {venta.Total}</p>
            <p>Descuento: {venta.DescuentoTotal}</p>
            <p>Vuelto: {venta.Vuelto}</p>
          </card>
        </div>
      );
    }
  }

  getPagosJSX(pagos) {
    if (pagos) {
      return pagos.map(pago => {
        return (
          <div key={pago.IdPago}>
            <tr>
              <td>{pago.Monto}</td>
              <td>{pago.TipoPago}</td>
              <td>{pago.Referencia}</td>
            </tr>
          </div>
        );
      });
    }
  }
  async getPagos() {
    const IdRegistroVenta = this.props.match.params.IdRegistroVenta;
    try {
      const response = await fetch(`/api/pagos/get/${IdRegistroVenta}`);
      const pagos = await response.json();
      this.setState({
        Pagos: pagos.respuesta,
        isLoading: false
      });
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  render() {
    return (
      <div className="container mt-5">
        {this.getVentaJSX(this.state.Venta)}
        <div>
          <table className="table table-hover">
            <thead>
              <tr>
                <th scope="col">Monto</th>
                <th scope="col">TipoPago</th>
                <th scope="col">Referencia</th>
              </tr>
            </thead>

            <tbody>{this.getPagosJSX(this.state.Pagos)}</tbody>
          </table>
        </div>
      </div>
    );
  }
}

export default DetalleRegistroVenta;
