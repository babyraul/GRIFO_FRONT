import React, { Component } from "react";
import printA4 from "./A4";
import "./styles/Pagos.css";
import printTicket from "./Ticket";
import swal from "sweetalert";

class DetalleRegistroVenta extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Venta: [],
      isLoading: null,
      error: null,
      Pagos: [],
      DetallesVenta: [],
      respuestaDeleteRegistroVenta: null
    };
    this.getVenta = this.getVenta.bind(this);
    this.getVentaJSX = this.getVentaJSX.bind(this);
    this.getPagos = this.getPagos.bind(this);
    this.getDetalleVenta = this.getDetalleVenta.bind(this);
    this.handleSavePDF = this.handleSavePDF.bind(this);
    this.handlePrintTicket = this.handlePrintTicket.bind(this);
    this.handleOnDeleteVenta = this.handleOnDeleteVenta.bind(this);
  }
  componentDidMount() {
    this.getVenta();
    this.getPagos();
    this.getDetalleVenta();
  }

  handleOnDeleteVenta(IdRegistroVenta) {
    return async () => {
      const willDelete = await swal({
        title: "¿Está seguro?",
        text: "¿Desea anular ésta Venta?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
        closeOnClickOutside: false
      });

      if (willDelete) {
        await this.deleteRegistroVenta(IdRegistroVenta);
        await this.getVenta(IdRegistroVenta)
      }

    };
  }

  async deleteRegistroVenta(IdRegistroVenta) {
    await fetch(`/api/ventas/delete/${IdRegistroVenta}`, {
      method: "POST",
      body: JSON.stringify({
        IdRegistroVenta: IdRegistroVenta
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
        this.setState({ respuestaDeleteRegistroVenta: responseData.respuesta });
        if (this.state.respuestaDeleteRegistroVenta === true) {
          swal(
            "¡Anulada!",
            "¡La Venta ha sido anulada satisfactoriamente!",
            "success"
          );
        }
      })
      .catch(error => this.setState({ error, isLoading: false }));   
  }
 async getVenta(IdRegistroVenta) {
    var IdRegistroVenta = this.props.match.params.IdRegistroVenta;

    await fetch(`/api/ventas/get/${IdRegistroVenta}`)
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
            <label className="mr-3"> <h5>Fecha</h5>{this.formatDate(venta.FechaEmision)}</label> 
            <label className="mr-3"> <h5>Cliente RUC </h5>{venta.NroTipoDocumento}</label>  
            <label className="mr-3"> <h5>Cliente Razón Social</h5>{venta.RazonSocial}</label> 
            <label className="mr-3"> <h5>Sucursal</h5>{venta.Sucursal}</label>  
            <label className="mr-3"> <h5>Estado</h5>{venta.Estado}</label>  <br/> <br/>
            <label className="mr-3"> <h5>Comprobante</h5>{venta.TipoComprobante}</label> 
            <label className="mr-3"> <h5>Serie</h5>{venta.Serie}</label>   
            <label className="mr-3"> <h5>Numero</h5>{venta.NumeroComprobante}</label>  
            <label className="mr-3"> <h5>Moneda</h5>{venta.Abreviatura}</label>  
            <label className="mr-3"> <h5>Gravadas</h5>{venta.Gravadas}</label>  
            <label className="mr-3"> <h5>Exoneradas</h5>{venta.Exoneradas}</label>  
            <label className="mr-3"> <h5>Inafectas</h5>{venta.Inafectas}</label>  
            <label className="mr-3"> <h5>IGV</h5>{venta.IGV}</label>  
            <label className="mr-3"> <h5>ICBPER</h5>{venta.ICBPER}</label>  
            <label className="mr-3"> <h5>Total</h5>{venta.Total}</label>  
            <label className="mr-3"> <h5>Descuento</h5>{venta.DescuentoTotal}</label>  
            <label className="mr-3"> <h5>Vuelto</h5>{venta.Vuelto}</label>  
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

  formatDate(date) {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    return [year, month, day].join("-");
  }


  async handleSavePDF() {
    printA4(
      this.state.DetallesVenta,
      this.state.Venta
      )
  }
  async handlePrintTicket() {
    printTicket(
      this.state.DetallesVenta,
      this.state.Venta
      )
  }

  render() {
    return (
      <div className="detalles__venta">
        <div className="opciones__venta">
        <button
            className="btn btn-outline-danger ml-1 mr-1"
            onClick={this.handleOnDeleteVenta(this.state.Venta.IdRegistroVenta)}
          >Anular {' '}
            {<i className="fas fa-trash-alt"></i>}
          </button>
          <button
            className="btn btn-outline-success ml-1 mr-1"
            onClick={this.handleSavePDF}
          >A4 {' '}
            {<i className="fas fa-print"></i>}
          </button>
          <button
            className="btn btn-outline-info ml-1 mr-1"
            onClick={this.handlePrintTicket}
          >80 {' '}
            {<i className="fas fa-print"></i>}
          </button>
        </div>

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
