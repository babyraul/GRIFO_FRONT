import React from "react";
import moment from "moment";
import ReactTable from "react-table";
import matchSorter from "match-sorter";
import PageLoading from "../PageLoading";
import PageError from "../PageError";
import Header from "../Header";

class CierreCajaCentralizado extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            productos: [
                {
                    Codigo: "Caja 01",
                    CodigoBarra: "Usuario1",
                    total: "1200.00",
                    Efectivo: "1500.00",
                    POST: "800.00",
                    Yape: "300.00",
                    otros: "200.00",
                    plin: "560.00",
                    fechacierre: "2024-01-15"
                },
                {
                    Codigo: "Caja 02",
                    CodigoBarra: "Usuario2",
                    total: "20000.00",
                    Efectivo: "2200.50",
                    POST: "1200.75",
                    Yape: "450.25",
                    otros: "10.00",
                    plin: "100.00",
                    fechacierre: "2024-01-15"
                },
                {
                    Codigo: "Caja 03",
                    CodigoBarra: "Usuario3",
                    total: "18000.00",
                    Efectivo: "1800.00",
                    POST: "950.00",
                    Yape: "280.50",
                    otros: "600.00",
                    plin: "80.00",
                    fechacierre: "2024-01-15"
                }
            ],
            columns: [],
            isLoading: false,
            fecha: this.formatMomentForInput(moment())
        }
    }

    formatMomentForInput = (momentDate) => {
        return momentDate.format("YYYY-MM-DD");
    }

    onChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        });
    }

    render(){
        return (
            <section className="ventas-fpay-section-vh pt-5">
                <div className="container">
                    <div className="justify-content-center contenedor-fecha-fpay caja-fondo-blanco-m-2">
                        <span className="align-self-center letra-fecha-fpay">
                            Fecha:
                        </span>

                        <input  type="date"
                                className="input__linea mr-1 pl-2 mt-3 mb-3 linea-fecha-fpay"
                                name="fecha"
                                onChange={this.onChange}
                                value={this.state.fecha}/>

                    </div>
                    <ReactTable
                        id="table-productos-to-xls"
                        data={this.state.productos}
                        pages={-1}
                        loading={this.state.isLoading}
                        defaultFilterMethod={(filter, row) =>
                            String(row[filter.id]) === filter.value
                        }
                        manual={true}
                        filterable={true}
                        sortable={true}
                        columns={[
                            {
                                columns: [
                                    {
                                        Header: "Caja",
                                        id: "Caja",
                                        width: 120,
                                        accessor: d => d.Codigo,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Caja"]}),
                                        filterAll: true
                                    },
                                    {
                                        Header: "Usuario",
                                        id: "Usuario",
                                        width: 150,
                                        accessor: d => d.CodigoBarra,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Usuario"]}),
                                        filterAll: true
                                    },
                                    {
                                        id: 'FechaCierre',
                                        Header: 'FechaCierre',
                                        width: 150,
                                        accessor: d => d.fechacierre
                                    },
                                    {
                                        id: 'total',
                                        Header: 'Total',
                                        width: 150,
                                        accessor: d => d.total
                                    },
                                    {
                                        Header: "Efectivo",
                                        id: "Efectivo",
                                        width: 150,
                                        accessor: d => d.Efectivo,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Efectivo"]}),
                                        filterAll: true
                                    },
                                    {
                                        id: 'YAPE',
                                        Header: 'YAPE',
                                        width: 150,
                                        accessor: d => d.Yape
                                    },
                                    {
                                        id: 'POST',
                                        Header: 'POST',
                                        width: 150,
                                        accessor: d => d.POST,
                                    },
                                    {
                                        id: 'otros',
                                        Header: 'Otra Tarjeta',
                                        width: 150,
                                        accessor: d=>d.otros
                                    },
                                    {
                                        id: 'plin',
                                        Header: 'Plin',
                                        width: 150,
                                        accessor: d => d.plin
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
            </section>
        );
    }
}

export default CierreCajaCentralizado;