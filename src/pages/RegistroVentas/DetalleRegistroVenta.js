import React, { Component } from "react";
import "./styles/Pagos.css";

class DetalleRegistroVenta extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Venta: [],
      isLoading: null,
      error: null,
      Pagos: [],
      DetallesVenta: []
    };
    this.getVenta = this.getVenta.bind(this);
    this.getVentaJSX = this.getVentaJSX.bind(this);
    this.getPagos = this.getPagos.bind(this);
    this.getDetalleVenta = this.getDetalleVenta.bind(this);
  }
  componentDidMount() {
    this.getVenta();
    this.getPagos();
    this.getDetalleVenta();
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
        <div>
          <card key={venta.IdRegistroVenta}>            
            <span>Fecha: {venta.FechaEmision}</span> <span></span>
            <span>Cliente RUC: {venta.NroTipoDocumento}</span> <span></span> 
            <span>Cliente Razón Social: {venta.RazonSocial}</span>  <span></span>
            <span>Sucursal: {venta.Sucursal}</span>  <span></span>
            <span>Estado: {venta.Estado}</span>  <span></span>
            <span>Tipo Comprobante: {venta.TipoComprobante}</span>  <span></span>
            <span>Serie: {venta.Serie}</span>  <span></span>
            <span>NumeroComprobante: {venta.NumeroComprobante}</span>  <span></span>
            <span>Moneda: {venta.Abreviatura}</span>  <span></span>
            <span>Gravadas: {venta.Gravadas}</span>  <span></span>
            <span>Exoneradas: {venta.Exoneradas}</span>  <span></span>
            <span>Inafectas: {venta.Inafectas}</span>  <span></span>
            <span>IGV: {venta.IGV}</span>  <span></span>
            <span>ICBPER: {venta.ICBPER}</span>  <span></span>
            <span>Total: {venta.Total}</span>  <span></span>
            <span>Descuento: {venta.DescuentoTotal}</span>  <span></span>
            <span>Vuelto: {venta.Vuelto}</span>  <span></span>
          </card>
        </div>
      );
    }
  }

  getPagosJSX(pagos) {
    if (pagos) {
      return pagos.map(pago => {
        return (
          <div className="items__carrito">
            <card key={pago.IdPago} className="item__carrito">
              <p>{pago.Monto}</p>
              <p>{pago.TipoPago}</p>
              <p>{pago.Referencia}</p>
            </card>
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

  getDetalleVenta(IdRegistroVenta) {
    var IdRegistroVenta = this.props.match.params.IdRegistroVenta;

    fetch(`/api/ventas/detalles/${IdRegistroVenta}`)
      .then(response => response.json())
      .then(DetallesVenta =>
        this.setState({
          DetallesVenta: DetallesVenta.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getDetalleVentaJSX(items) {
    if (items) {
      return items.map(item => {
        return (
          <div className="items__carrito">
            <card key={item.IdDetalleVenta} className="item__carrito">
              <p>{item.Cantidad}</p>
              <p>{item.NombreProducto}</p>
              <p>{item.NombrePresentacion}</p>
              <p>{item.PrecioVenta}</p>
              <p>{item.PrecioVenta * item.Cantidad}</p>
            </card>
          </div>
        );
      });
    }
  }

  render() {
    return (
      <div className="detalles__venta">
        <div class="accordion" id="accordionExample">
          <div class="card">
            <div class="card-header" id="headingOne">
              <h2 class="mb-0">
                <button
                  class="btn btn-link"
                  type="button"
                  data-toggle="collapse"
                  data-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                >
                  Detalle de Venta
                </button>
              </h2>
            </div>

            <div
              id="collapseOne"
              class="collapse show"
              aria-labelledby="headingOne"
              data-parent="#accordionExample"
            >
              <div class="card-body">
                <div>{this.getVentaJSX(this.state.Venta)}</div>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header" id="headingTwo">
              <h2 class="mb-0">
                <button
                  class="btn btn-link collapsed"
                  type="button"
                  data-toggle="collapse"
                  data-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  Pagos
                </button>
              </h2>
            </div>
            <div
              id="collapseTwo"
              class="collapse"
              aria-labelledby="headingTwo"
              data-parent="#accordionExample"
            >
              <div class="card-body">
                <div>
                  <div className="">
                    <div id="carrito" className="">
                      <card className="titulo__item__carrito">
                        <p>Monto</p>
                        <p>TipoPago</p>
                        <p>Referencia</p>
                      </card>
                      {this.getPagosJSX(this.state.Pagos)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header" id="headingThree">
              <h2 class="mb-0">
                <button
                  class="btn btn-link collapsed"
                  type="button"
                  data-toggle="collapse"
                  data-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  Productos
                </button>
              </h2>
            </div>
            <div
              id="collapseThree"
              class="collapse"
              aria-labelledby="headingThree"
              data-parent="#accordionExample"
            >
              <div class="card-body">
                <div>
                  <div className="">
                    <div id="carrito" className="">
                      <card className="titulo__item__carrito">
                        <p>Cantidad</p>
                        <p>Producto</p>
                        <p>Presentacion</p>
                        <p>Precio</p>
                        <p>Importe</p>
                      </card>
                      {this.getDetalleVentaJSX(this.state.DetallesVenta)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default DetalleRegistroVenta;
