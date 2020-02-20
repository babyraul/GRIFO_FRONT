import React, { Component } from "react";
import "react-moment";
import moment from "moment";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import SelectSearch from "react-select-search";
// import "../../componentes/styles/SelectSearch.css";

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
      FechaInicio: null,
      FechaFin: null,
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
  }
  componentDidMount() {
    const Fecha = new Date();
    // this.getReporteVentasRango(moment(Fecha).format("YYYY-MM-DD"),moment(Fecha).format("YYYY-MM-DD"))
    this.getReporteVentasRango("2020-01-01", "2020-02-19");
    this.getReporteTotalVentasRango("2020-01-01", "2020-02-19");
    this.getReporteVentasClienteRango("2020-01-01", "2020-02-19", 287);
    this.getReporteVentasModalidadPago("2020-01-01", "2020-02-19", 2);
    this.getClientes()
  }
  async getReporteVentasRango(Inicio, Fin) {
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

  async getReporteTotalVentasRango(Inicio, Fin) {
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

  async getReporteVentasClienteRango(Inicio, Fin, IdCliente) {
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

  async getReporteVentasModalidadPago(Inicio, Fin, IdModalidadPago) {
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
      const response = await fetch(
        `/api/clientes/emp/`
      );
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
  


  handleTipoReporte(TipoReporte) {
    this.setState({
      TipoReporte: TipoReporte
    });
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
        Reporte = this.state.ReporteTotalVentasRango;

      case "Modalidad":
        Reporte = this.state.ReporteVentasModalidadPago;
        break;
    }
    return (
      <>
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
            <h6 align="right">Selecciona el Cliente</h6>   
            {/* <SelectSearch
              name="IdLote"
              value={props.IdLote}
              onChange={props.seleccionarlote}
              options={listLotes(props.lotes)}
              className="select-search-box"
              placeholder="Selecciona"
              required
            /> */}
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
