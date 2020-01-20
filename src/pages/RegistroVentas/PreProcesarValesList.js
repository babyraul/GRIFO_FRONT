import React from "react";
import { Link } from "react-router-dom";
// import PageLoading from "../PageLoading.js";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";

class PreProcesarValesList extends React.Component{
    constructor() {
        super();
        this.state = {
          datapreProcesarVales: {
            preProcesarVales: []
          },

          loading: true,
          error: null
        };
    }

    componentDidMount = () => {
        this.getPreProcesarVales()
        // this.intervalo=setInterval(this.getPreProcesarVales,3000) //Si deseo que me cargue a cada rato la lista se descomenta esta y la del componentWillUnmount
    }

    componentWillUnmount(){
        // clearInterval(this.intervalo)
    }

    getPreProcesarVales = async () => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/vales/preProcesarValesList`);
            const preProcesarVales = await response.json();
            this.setState({
                loading: false,
                datapreProcesarVales: preProcesarVales
            });
            console.log(preProcesarVales)
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    render(){
        if (this.state.loading === true && this.state.datapreProcesarVales === undefined) {
            return (
              <React.Fragment>
                <Header
                  parent_icon={parent_icon_header}
                  child_icon={child_icon_header}
                  parent="PreProcesarVales"
                  child="No Generadas"
                />
                <div className="d-flex justify-content-center">
                  <label>Cargando...</label>
                  <div className="spinner-border text-primary ml-3" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              </React.Fragment>
            );
        }
        if (this.state.datapreProcesarVales.preProcesarVales.length === 0) {
            return (
                <React.Fragment>
                  <Header
                    parent_icon={parent_icon_header}
                    child_icon={child_icon_header}
                    parent="PreProcesarVales"
                    child="No Generadas"
                  />
                  <div className="p-5">
                    <div>
                      Lista Vacía
                    </div>
                  </div>
                </React.Fragment>
            )
        }else{
            const filtrarPreProcesarVales = this.state.datapreProcesarVales.preProcesarVales

            if (this.state.error) {
                return `Error: ${this.state.error.message}`;
            }

            if (filtrarPreProcesarVales.length === 0) {
                return(
                    <React.Fragment>
                        <Header
                            parent_icon={parent_icon_header}
                            child_icon={child_icon_header}
                            parent="PreProcesarVales"
                            child="No Generadas"
                        />
                        <div className="p-5">
                            <div>
                                <h3>No se encontraron PreProcesarVales sin Generar</h3>
                            </div>
                        </div>
                    </React.Fragment>
                )
            }

            return(
                <React.Fragment>
                    <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="PreProcesarVales"
                        child="No Generadas"
                    />
                    <div className="p-5">
                        <div className="row">
                            <ReactTable
                                data={filtrarPreProcesarVales}
                                filterable
                                defaultFilterMethod={(filter, row) =>
                                  String(row[filter.id]) === filter.value
                                }
                                columns={[
                                    {
                                        columns:[
                                            {
                                                Header: "Cliente",
                                                id: "RazonSocial",
                                                headerClassName: "card-header bg-dark text-white",
                                                width:300,
                                                accessor: d => d.Alias.concat(" - ",d.RazonSocial),
                                                filterMethod: (filter, rows) =>
                                                  matchSorter(rows, filter.value, { keys: ["RazonSocial"] }),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Fecha de Emisión",
                                                id: "FechaEmision",
                                                headerClassName: "card-header bg-dark text-white",
                                                width:180,
                                                accessor: d => d.FechaEmision,
                                                filterMethod: (filter, rows) =>
                                                  matchSorter(rows, filter.value, { keys: ["FechaEmision"] }),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Monto Total",
                                                id: "Total",
                                                headerClassName: "card-header bg-dark text-white",
                                                width:150,
                                                accessor: d => d.Simbolo.concat(" ",
                                                  d.Total.toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })),
                                                filterMethod: (filter, rows) =>
                                                  matchSorter(rows, filter.value, { keys: ["Total"] }),
                                                filterAll: true,
                                                style:{textAlign:"right"}
                                            },
                                            {
                                                Header: "Pago",
                                                id: "ModalidadPagoNombre",
                                                headerClassName: "card-header bg-dark text-white",
                                                width:80,
                                                accessor: d => d.ModalidadPagoNombre,
                                                filterMethod: (filter, rows) =>
                                                  matchSorter(rows, filter.value, { keys: ["ModalidadPagoNombre"] }),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Documento",
                                                id: "Descripcion",
                                                headerClassName: "card-header bg-dark text-white",
                                                width:120,
                                                accessor: d => d.Descripcion,
                                                filterMethod: (filter, rows) =>
                                                  matchSorter(rows, filter.value, { keys: ["Descripcion"] }),
                                                filterAll: true
                                            },
                                            {
                                              Header: "Usuario",
                                              id: "Usuario",
                                              headerClassName: "card-header bg-dark text-white",
                                              width:120,
                                              accessor: d => d.Usuario,
                                              filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Usuario"] }),
                                              filterAll: true
                                            },
                                            {
                                                Header: "Acción",
                                                filterable:false,
                                                headerClassName: "card-header ",
                                                width:80,
                                                Cell: original => {
                                                  return (
                                                    <Link title="Editar Vale para Procesar" className="btn btn-outline-info ml-1 mr-1" 
                                                    to={
                                                      "/procesarvales/edit/" + original.original.IdPreProcesarVale
                                                    }>

                                                      <i class="fas fa-eye "></i>
                                                      
                                                    </Link>
                                                  );
                                                }
                                            }
                                        ]
                                    }
                                ]}
                                defaultPageSize={5}
                                className="-striped -highlight"
                                previousText="Anterior"
                                nextText="Siguiente"
                                loadingText="Cargando..."
                                noDataText="No se encontraron registros"
                                pageText="Página"
                                ofText="de"
                                rowsText="filas"
                                pageSizeOptions={[5, 10, 20, 25, 50, 100]}
                            />
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}

export default PreProcesarValesList