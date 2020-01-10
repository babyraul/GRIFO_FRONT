import React, { Component } from "react";
import printA4 from "./A4";
import "./styles/Pagos.css";
import printTicket from "./Ticket";
import swal from "sweetalert";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-add-property-501white.png";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";

import "react-moment";
import moment from "moment";

class DetalleRegistroVale extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Vale: [],
      isLoading: null,
      error: null,
      Pagos: [],
      DetallesVale: [],
      respuestaDeleteRegistroVale: null
    };
    this.getVale = this.getVale.bind(this);
    this.getValeJSX = this.getValeJSX.bind(this);
    this.getPagos = this.getPagos.bind(this);
    this.getDetalleVale = this.getDetalleVale.bind(this);
    this.handleSavePDF = this.handleSavePDF.bind(this);
    this.handlePrintTicket = this.handlePrintTicket.bind(this);
    this.handleOnDeleteVale = this.handleOnDeleteVale.bind(this);
  }
  componentDidMount() {
    this.getVale();
    this.getPagos();
    this.getDetalleVale();
  }

  handleOnDeleteVale(IdVale) {
    return async () => {
      const willDelete = await swal({
        title: "¿Está seguro?",
        text: "¿Desea anular ésta Vale?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
        closeOnClickOutside: false
      });

      if (willDelete) {
        await this.deleteRegistroVale(IdVale);
        await this.getVale(IdVale);
      }
    };
  }

  async deleteRegistroVale(IdVale) {
    await fetch(`/api/vales/delete/${IdVale}`, {
      method: "POST",
      body: JSON.stringify({
        IdVale: IdVale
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
        this.setState({ respuestaDeleteRegistroVale: responseData.respuesta });
        if (this.state.respuestaDeleteRegistroVale === true) {
          swal(
            "¡Anulado!",
            "¡La Vale ha sido anulado satisfactoriamente!",
            "success"
          );
        }
      })
      .catch(error => this.setState({ error, isLoading: false }));
  }

  async getVale(IdVale) {
    var IdVale = this.props.match.params.IdVale;

    await fetch(`/api/vales/get/${IdVale}`)
      .then(response => response.json())
      .then(Vale =>
        this.setState({
          Vale: Vale.respuesta[0],
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getValeJSX(Vale) {
    if (Vale) {
      return (
        <div className="container">
          <div className="form-group row">
            <label className="col-2">Fecha</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={moment(Vale.FechaEmision).format("DD-MM-YYYY")}
              className="form-control col-2"
              required
              readOnly
            />
            <label className="col-2">Moneda</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.Abreviatura}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">Cliente RUC</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.NroTipoDocumento}
              className="form-control col-10"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">Razón Social</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.RazonSocial}
              className="form-control col-10"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">Sucursal</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.Sucursal}
              className="form-control col-10"
              required
              readOnly
            />
          </div>

          <div className="form-group row">
            <label className="col-2">Total</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.Total && Vale.Total.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
            <label className="col-2">Descuento</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.DescuentoTotal && Vale.DescuentoTotal.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
            <label className="col-2">Vuelto</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.Vuelto && Vale.Vuelto.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>

          <div className="form-group row">
            <label className="col-2">Gravadas</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.Gravadas && Vale.Gravadas.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">Inafectas</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.Inafectas && Vale.Inafectas.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">Exoneradas</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.Exoneradas && Vale.Exoneradas.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">Gratuitas</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.Gratuitas && Vale.Gratuitas.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">IGV</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.IGV && Vale.IGV.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">ICBPER</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.ICBPER && Vale.ICBPER.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">ISC</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.ISC && Vale.ISC.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
          <div className="form-group row">
            <label className="col-2">IVAP</label>
            <input
              type="text"
              name="Nombre"
              autoFocus
              value={Vale.IVAP && Vale.IVAP.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
              className="form-control col-2"
              required
              readOnly
            />
          </div>
        </div>
      );
    }
  }

  getPagosJSX(pagos) {
    if (pagos) {
      return (
        <ReactTable
          id="table-pagos"
          data={this.state.Pagos}
          filterable
          defaultFilterMethod={(filter, row) =>
            String(row[filter.id]) === filter.value
          }
          columns={[
            {
              columns: [
                {
                  Header: "Monto",
                  id: "Monto",
                  accessor: d => d.Monto.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}),
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["Monto"] }),
                  filterAll: true
                },
                {
                  Header: "Tipo Pago",
                  id: "TipoPago",
                  accessor: d => d.TipoPago,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["TipoPago"] }),
                  filterAll: true
                },
                {
                  Header: "Estado",
                  id: "Estado",
                  accessor: d => d.Estado.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}),
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["Estado"] }),
                  filterAll: true
                },
                {
                  Header: "Fecha de Pago",
                  id: "FechaPago",
                  accessor: d => d.FechaPago,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["FechaPago"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Referencia",
                  id: "Referencia",
                  accessor: d => d.Referencia,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Referencia"]
                    }),
                  filterAll: true
                },
              ]
            }
          ]}
          defaultPageSize={10}
          className="-striped -highlight"
          previousText="Anterior"
          nextText="Siguiente"
          noDataText="No se encontraron registros"
          loadingText="Cargando..."
          ofText="de"
          rowsText="filas"
          pageText="Página"
          pageSizeOptions={[10, 20, 25, 50, 100]}
        />
      );
    }
  }
  async getPagos() {
    const IdVale = this.props.match.params.IdVale;
    try {
      const response = await fetch(`/api/pagos/vale/get/${IdVale}`);
      const pagos = await response.json();
      this.setState({
        Pagos: pagos.respuesta,
        isLoading: false
      });
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  getDetalleVale(IdVale) {
    var IdVale = this.props.match.params.IdVale;

    fetch(`/api/vales/detalles/${IdVale}`)
      .then(response => response.json())
      .then(DetallesVale =>
        this.setState({
          DetallesVale: DetallesVale.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getDetalleValeJSX(items) {
    if (items) {
      return (
        <ReactTable
          id="table-productos-Vale"
          data={this.state.DetallesVale}
          filterable
          defaultFilterMethod={(filter, row) =>
            String(row[filter.id]) === filter.value
          }
          columns={[
            {
              columns: [
                {
                  Header: "Cantidad",
                  id: "Cantidad",
                  accessor: d => d.Cantidad,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["Cantidad"] }),
                  filterAll: true
                },
                {
                  Header: "Nombre Producto",
                  id: "NombreProducto",
                  accessor: d => d.NombreProducto,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["NombreProducto"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Precio",
                  id: "PrecioVenta",
                  accessor: d => d.PrecioVenta && d.PrecioVenta.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}),
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["PrecioVenta"]
                    }),
                    style:{
                      textAlign:"right"
                    },
                  filterAll: true
                },
                {
                  Header: "Importe",
                  id: "Importe",
                  accessor: d => d.Importe && d.Importe.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2}),
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Importe"]
                    }),
                    style:{
                      textAlign:"right"
                    },
                  filterAll: true
                }
              ]
            }
          ]}
          defaultPageSize={10}
          className="-striped -highlight"
          previousText="Anterior"
          nextText="Siguiente"
          noDataText="No se encontraron registros"
          loadingText="Cargando..."
          ofText="de"
          rowsText="filas"
          pageText="Página"
          pageSizeOptions={[10, 20, 25, 50, 100]}
        />
      );
    }
  }

  async handleSavePDF() {
    printA4(this.state.DetallesVale, this.state.Vale);
  }
  async handlePrintTicket() {
    printTicket(this.state.DetallesVale, this.state.Vale);
  }

  render() {
    return (
      <>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Vale"
          child={
            `Detalles: ` +
            this.state.Vale.Serie +
            " - " +
            this.state.Vale.NumeroComprobante +
            " - " +
            this.state.Vale.Estado
          }
        />

        <div className="detalles__venta">
          <div className="opciones__venta">
            {/* <button
              className="btn btn-outline-success ml-1 mr-1"
              // onClick={this.handleOnDeleteVale(
              //   this.state.Vale.IdVale
              // )}
            >
              Procesar {<i class="fas fa-ellipsis-h"></i>}
            </button> */}
            {this.state.Vale.Estado !== "ANULADO" && (
              <button
                className="btn btn-outline-danger ml-1 mr-1"
                onClick={this.handleOnDeleteVale(this.state.Vale.IdVale)}
              >
                Anular {<i className="fas fa-trash-alt"></i>}
              </button>
            )}
            <button
              className="btn btn-outline-success ml-1 mr-1"
              onClick={this.handleSavePDF}
            >
              A4 {<i className="fas fa-print"></i>}
            </button>
            <button
              className="btn btn-outline-info ml-1 mr-1"
              onClick={this.handlePrintTicket}
            >
              80 {<i className="fas fa-print"></i>}
            </button>
          </div>

          <ul class="nav nav-pills mb-3" id="pills-tab" role="tablist">
            <li class="nav-item">
              <a
                class="nav-link active"
                id="pills-home-tab"
                data-toggle="pill"
                href="#pills-home"
                role="tab"
                aria-controls="pills-home"
                aria-selected="true"
              >
                Detalle de Vale
              </a>
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                id="pills-profile-tab"
                data-toggle="pill"
                href="#pills-profile"
                role="tab"
                aria-controls="pills-profile"
                aria-selected="false"
              >
                Pagos
              </a>
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                id="pills-contact-tab"
                data-toggle="pill"
                href="#pills-contact"
                role="tab"
                aria-controls="pills-contact"
                aria-selected="false"
              >
                Productos
              </a>
            </li>
          </ul>
          <div class="tab-content" id="pills-tabContent">
            <div
              class="tab-pane fade show active"
              id="pills-home"
              role="tabpanel"
              aria-labelledby="pills-home-tab"
            >
              <div>{this.getValeJSX(this.state.Vale)}</div>
            </div>
            <div
              class="tab-pane fade"
              id="pills-profile"
              role="tabpanel"
              aria-labelledby="pills-profile-tab"
            >
              {this.getPagosJSX(this.state.Pagos)}
            </div>
            <div
              class="tab-pane fade"
              id="pills-contact"
              role="tabpanel"
              aria-labelledby="pills-contact-tab"
            >
              {this.getDetalleValeJSX(this.state.DetallesVale)}
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default DetalleRegistroVale;
