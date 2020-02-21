import React, { Component } from "react";
import "react-moment";
import moment from "moment";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import SelectSearch from "react-select-search";

class ReporteVentas extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ReporteVentasRango: [],
      ReporteTotalVentasRango: [],
      ReporteVentasClienteRango: [],
      ReporteVentasModalidadPago: [],
      IdCliente: null,
      ModalidadPago: null,
      FechaInicio: new Date(),
      FechaFin: new Date(),
      TipoReporte: "VentaRango",
      Clientes: []
    };

    this.getReporteVentasRango = this.getReporteVentasRango.bind(this);

    this.getReporteTotalVentasRango = this.getReporteTotalVentasRango.bind(
      this
    );
    this.getReporteVentasClienteRango = this.getReporteVentasClienteRango.bind(
      this
    );
    this.getReporteVentasModalidadPago = this.getReporteVentasModalidadPago.bind(
      this
    );
    this.handleTipoReporte = this.handleTipoReporte.bind(this);
    this.getClientes = this.getClientes.bind(this);
    this.listClientes = this.listClientes.bind(this);
    this.handleSelectCliente = this.handleSelectCliente.bind(this);
    this.handleFechaInicio = this.handleFechaInicio.bind(this);
    this.handleFechaFin = this.handleFechaFin.bind(this);
  }
  componentDidMount() {
    const Fecha = new Date();
    // this.getReporteVentasRango(moment(Fecha).format("YYYY-MM-DD"),moment(Fecha).format("YYYY-MM-DD"))
    this.getReporteVentasRango();
    this.getReporteTotalVentasRango();
    this.getReporteVentasClienteRango(287);
    this.getReporteVentasModalidadPago(2);
    this.getClientes();
  }
  async getReporteVentasRango() {
    let Inicio = moment(this.state.FechaInicio).format("YYYY-MM-DD");
    let Fin = moment(this.state.FechaFin).format("YYYY-MM-DD");

    try {
      const response = await fetch(
        `/api/ventas/reporte/ventas/fecha/${Inicio}/${Fin}`
      );
      const ReporteVentasRango = await response.json();
      this.setState({
        ReporteVentasRango: ReporteVentasRango.respuesta,
        isLoading: false
      });
      return ReporteVentasRango;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getReporteTotalVentasRango() {
    let Inicio = moment(this.state.FechaInicio).format("YYYY-MM-DD");
    let Fin = moment(this.state.FechaFin).format("YYYY-MM-DD");
    try {
      const response = await fetch(
        `/api/ventas/reporte/total/fecha/${Inicio}/${Fin}`
      );
      const ReporteTotalVentasRango = await response.json();
      this.setState({
        ReporteTotalVentasRango: ReporteTotalVentasRango.respuesta[0].Total.toLocaleString(
          "en",
          {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }
        ),
        isLoading: false
      });
      return ReporteTotalVentasRango;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getReporteVentasClienteRango(IdCliente) {
    let Inicio = moment(this.state.FechaInicio).format("YYYY-MM-DD");
    let Fin = moment(this.state.FechaFin).format("YYYY-MM-DD");

    try {
      const response = await fetch(
        `/api/ventas/reporte/cliente/fecha/${Inicio}/${Fin}/${IdCliente}`
      );
      const ReporteVentasClienteRango = await response.json();
      this.setState({
        ReporteVentasClienteRango: ReporteVentasClienteRango.respuesta,
        isLoading: false
      });
      return ReporteVentasClienteRango;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getReporteVentasModalidadPago(IdModalidadPago) {
    let Inicio = moment(this.state.FechaInicio).format("YYYY-MM-DD");
    let Fin = moment(this.state.FechaFin).format("YYYY-MM-DD");

    try {
      const response = await fetch(
        `/api/ventas/reporte/modalidad/fecha/${Inicio}/${Fin}/${IdModalidadPago}`
      );
      const ReporteVentasModalidadPago = await response.json();
      this.setState({
        ReporteVentasModalidadPago: ReporteVentasModalidadPago.respuesta,
        isLoading: false
      });
      return ReporteVentasModalidadPago;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  async getClientes() {
    try {
      const response = await fetch(`/api/clientes/emp/`);
      const Clientes = await response.json();
      this.setState({
        Clientes: Clientes[1],
        isLoading: false
      });
      return Clientes;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }
  listClientes(Clientes) {
    return Clientes.map(cliente => {
      return {
        name: cliente.NombreCliente.concat("-", cliente.NroTipoDocumento),
        value: cliente.IdCliente
      };
    });
  }

  handleSelectCliente(e) {
    this.setState({ IdCliente: e.value });
    this.getReporteVentasClienteRango(e.value);
  }

  handleFechaInicio(e) {
    this.setState({ FechaInicio: e.target.value });
  }

  handleFechaFin(e) {
    this.setState({ FechaFin: e.target.value });
  }

  handleTipoReporte(TipoReporte) {
    this.setState({
      TipoReporte: TipoReporte
    });
    if (TipoReporte === "VentaRango") {
      this.getReporteVentasRango();
    }
  }

  render() {
    let OpcionFiltro = null;

    OpcionFiltro = this.state.TipoReporte;

    let Reporte = null;

    let TotalVentasRango = this.state.ReporteTotalVentasRango;

    switch (OpcionFiltro) {
      case "Cliente":
        Reporte = this.state.ReporteVentasClienteRango;
        break;
      case "VentaRango":
        Reporte = this.state.ReporteVentasRango;

      case "Modalidad":
        Reporte = this.state.ReporteVentasModalidadPago;
        break;
    }
    const styleCalendar = {
      border: "0.5px solid #acacac",
      borderRadius: "25px",
      outline: "none",
      flexBasis: "50%",
      alignSelf: "center"
    };
    return (
      <>
        <h4 className="mt-5" align="center">
          Selecciona las opciones de un reporte personalizado de Ventas
        </h4>
        <div
          className="d-flex justify-content-center"
          style={{ width: "40%", marginLeft: "30%" }}
        >
          <span className="align-self-center">Inicio: </span>
          <input
            type="date"
            onChange={this.handleFechaInicio}
            value={this.state.FechaInicio}
            className="input__linea mr-1 mt-3 mb-3"
            style={styleCalendar}
          />
          <span className="align-self-center">Fin: </span>
          <input
            type="date"
            onChange={this.handleFechaFin}
            value={this.state.FechaFin}
            className="input__linea mr-1 mt-3 mb-3"
            style={styleCalendar}
          />
        </div>
        <div
          style={{ width: "100%" }}
          className="d-flex justify-content-center"
        >
          <div className="pagos__tipo--comprobante" style={{ width: "50%" }}>
            <button
              type="button"
              className={
                this.state.TipoReporte === "VentaRango"
                  ? "pagos__tipo--comprobante--item--active"
                  : "pagos__tipo--comprobante--item"
              }
              value={this.state.TipoReporte}
              onClick={() => {
                this.handleTipoReporte("VentaRango");
              }}
            >
              Rango de Fechas
            </button>
            <button
              type="button"
              className={
                this.state.TipoReporte === "Cliente"
                  ? "pagos__tipo--comprobante--item--active"
                  : "pagos__tipo--comprobante--item"
              }
              value={this.state.TipoReporte}
              onClick={() => {
                this.handleTipoReporte("Cliente");
              }}
            >
              Cliente
            </button>
            <button
              type="button"
              className={
                this.state.TipoReporte === "Modalidad"
                  ? "pagos__tipo--comprobante--item--active"
                  : "pagos__tipo--comprobante--item"
              }
              value={this.state.TipoReporte}
              onClick={() => {
                this.handleTipoReporte("Modalidad");
              }}
            >
              Modalidad de Pago
            </button>
          </div>
        </div>
        {Reporte ? (
          <div className="container mt-5">
            {OpcionFiltro === "VentaRango" && (
              <h4 align="right"> Total ventas: {TotalVentasRango}</h4>
            )}
            {OpcionFiltro === "Cliente" && (
              <>
                <h4>Selecciona el Cliente</h4>
                <SelectSearch
                  name="IdCliente"
                  value={this.state.IdCliente}
                  onChange={this.handleSelectCliente}
                  options={this.listClientes(this.state.Clientes)}
                  className="select-search-box"
                  placeholder="Selecciona"
                  required
                />
              </>
            )}
            {OpcionFiltro === "Modalidad" && (
              <h4 align="right">Selecciona una modalidad de pago</h4>
            )}
            <ReactTable
              id="ventas"
              data={Reporte}
              filterable
              defaultFilterMethod={(filter, row) =>
                String(row[filter.id]) === filter.value
              }
              columns={[
                {
                  columns: [
                    // {
                    //   Header: "Opciones",
                    //   id: "IdRegistroVenta",
                    //   accessor: d => d.IdRegistroVenta,
                    //   filterMethod: (filter, rows) =>
                    //     matchSorter(rows, filter.value, {
                    //       keys: ["IdRegistroVenta"]
                    //     }),
                    //   Cell: f => {
                    //     return (
                    //       <div align="center">
                    //         <button
                    //           className="boton__outline-pequeno--c"
                    //           onClick={props.handleVerVenta(
                    //             f.original.IdRegistroVenta
                    //           )}
                    //         >
                    //           {<i class="fas fa-money-check"></i>}
                    //         </button>

                    //         {/* <button
                    //           className="btn btn-outline-success"
                    //           onClick={props.handleEnviarVenta(
                    //             f.original.IdRegistroVenta
                    //           )}
                    //         >
                    //           {<i class="fas fa-file-import"></i>}
                    //         </button> */}

                    //         {/* <button
                    //             IdRegistroVenta={f.value}
                    //             value={f.original.IdRegistroVenta}
                    //             type="button"
                    //             className="btn btn-outline-danger ml-3"
                    //           //   onClick={props.handleAnularVenta(f.original.IdRegistroVenta)}
                    //           >
                    //             {<i className="fas fa-trash-alt"></i>}
                    //           </button> */}
                    //       </div>
                    //     );
                    //   }
                    // },
                    {
                      Header: "Cliente",
                      id: "RazonSocial",
                      accessor: d => d.RazonSocial,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["RazonSocial"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Fecha",
                      id: "FechaEmision",
                      accessor: d =>
                        moment(d.FechaEmision).format("DD-MM-YYYY"),
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["FechaEmision"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Sucursal",
                      id: "Sucursal",
                      accessor: d => d.Sucursal,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, { keys: ["Sucursal"] }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Modalidad Pago",
                      id: "IdModalidadPago",
                      accessor: d => d.IdModalidadPago,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["IdModalidadPago"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Estado",
                      id: "Estado",
                      accessor: d => d.Estado,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["Estado"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Tipo Comprobante",
                      id: "TipoComprobante",
                      accessor: d => d.TipoComprobante,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["TipoComprobante"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Serie",
                      id: "Serie",
                      accessor: d => d.Serie,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["Serie"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Numero Comprobante",
                      id: "NumeroComprobante",
                      accessor: d => d.NumeroComprobante,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["NumeroComprobante"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Moneda",
                      id: "Abreviatura",
                      accessor: d => d.Abreviatura,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["Abreviatura"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Total",
                      id: "Total",
                      accessor: d =>
                        d.Total.toLocaleString("en", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        }),
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["Total"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            textAlign: "right",
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Gravadas",
                      id: "Gravadas",
                      accessor: d =>
                        d.Gravadas.toLocaleString("en", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        }),
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["Gravadas"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            textAlign: "right",
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Exoneradas",
                      id: "Exoneradas",
                      accessor: d =>
                        d.Exoneradas.toLocaleString("en", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        }),
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["Exoneradas"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            textAlign: "right",
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Inafectas",
                      id: "Inafectas",
                      accessor: d =>
                        d.Inafectas.toLocaleString("en", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        }),
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["Inafectas"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            textAlign: "right",
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "IGV",
                      id: "IGV",
                      accessor: d =>
                        d.IGV.toLocaleString("en", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        }),
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["IGV"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            textAlign: "right",
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "ICBPER",
                      id: "ICBPER",
                      accessor: d =>
                        d.ICBPER.toLocaleString("en", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        }),
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["ICBPER"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            textAlign: "right",
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
                    },
                    {
                      Header: "Descuento",
                      id: "DescuentoTotal",
                      accessor: d =>
                        d.DescuentoTotal.toLocaleString("en", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        }),
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["DescuentoTotal"]
                        }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            textAlign: "right",
                            background:
                              rowInfo && rowInfo.row.Estado === "ANULADA"
                                ? "#ffcccc"
                                : null
                          }
                        };
                      }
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
          </div>
        ) : (
          <div>Cargando Ventas</div>
        )}
      </>
    );
  }
}

export default ReporteVentas;
