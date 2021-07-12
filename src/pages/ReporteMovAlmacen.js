import React from "react";
import FiltroReporteMovAlmacen from "../componentes/ReporteMovAlmacen/FiltroReporteMovAlmacen";
import ReactTable from "react-table";
import moment from "moment";
import matchSorter from "match-sorter";


export default class ReporteMovAlmacen extends React.Component {


    constructor(props) {
        super(props);
        this.state = {
            movs: [],
            isLoading: false
        }
        this.onFiltrarPressedHandler = this.onFiltrarPressedHandler.bind(this);
    }

    onFiltrarPressedHandler(payload) {
        this.setState({isLoading: true})

    }

    render() {
        return (
            <div className="ml-5 mr-5 mt-5">
                <FiltroReporteMovAlmacen isLoading={this.state.isLoading} onFiltrarPressed={p => console.log(p)}/>
                <div className="row">
                    <ReactTable
                        data={this.state.data}
                        filterable
                        defaultFilterMethod={(filter, row) =>
                            String(row[filter.id]) === filter.value
                        }
                        columns={[
                            {
                                columns: [
                                    {
                                        Header: "Fecha Emisión",
                                        id: "FechaEmision",
                                        headerClassName: "",
                                        width: 100,
                                        accessor: d => moment(d.FechaEmision).format('DD-MM-YYYY'),
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["FechaEmision"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Cliente",
                                        id: "RazonSocial",
                                        headerClassName: "",
                                        width: 300,
                                        accessor: d => d.RazonSocial,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["RazonSocial"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Num Documento",
                                        id: "NroTipoDocumento",
                                        headerClassName: "",
                                        width: 150,
                                        accessor: d => d.NroTipoDocumento,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["NroTipoDocumento"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Documento",
                                        id: "TipoDocumento",
                                        headerClassName: "",
                                        width: 80,
                                        accessor: d => d.TipoDocumento,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["TipoDocumento"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Serie",
                                        id: "Serie",
                                        headerClassName: "",
                                        width: 80,
                                        accessor: d => d.Serie,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Serie"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Num Comprobante",
                                        id: "NumeroComprobante",
                                        headerClassName: "",
                                        width: 100,
                                        accessor: d => d.NumeroComprobante,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["NumeroComprobante"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Cantidad",
                                        id: "Cantidad",
                                        headerClassName: "",
                                        width: 55,
                                        accessor: d => d.Cantidad,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Cantidad"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Precio",
                                        id: "Precio",
                                        headerClassName: "",
                                        width: 100,
                                        accessor: d => d.Precio,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Precio"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Total",
                                        id: "Total",
                                        headerClassName: "",
                                        width: 100,
                                        accessor: d => d.Total,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Total"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Precio costo",
                                        id: "PrecioCostoConIgv",
                                        headerClassName: "",
                                        width: 100,
                                        accessor: d => d.PrecioCostoConIgv,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["PrecioCostoConIgv"]}),
                                        filterAll: true
                                    },
                                ]
                            }
                        ]}
                        defaultPageSize={20}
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
        );
    }
}
