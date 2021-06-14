import React from "react";
import moment from "moment";
import AsyncSelect from "react-select/async/dist/react-select.esm";
import ReactTable from "react-table";
import matchSorter from "match-sorter";
import {decimalAdjust} from "../../Global";

export default class Cotizaciones extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            fechaInicio: moment(new Date()).format('YYYY-MM-DD'),
            fechaFin: moment(new Date()).format('YYYY-MM-DD'),
            cliente: {},
            isLoading: false,
            cotizaciones: [],
        }

        this.onChangeCliente = this.onChangeCliente.bind(this);
        this.onChangeFecha = this.onChangeFecha.bind(this);
        this.fetchCotizaciones = this.fetchCotizaciones.bind(this);
    }

    searchClients(query) {
        return new Promise((resolve, reject) => {
            fetch(`/api/clientes/buscar/?query=${query}`)
                .then(r => r.json())
                .then(clientes => {
                    const mappedClientes = clientes.map(c => {
                        return {
                            label: `${c.PrimerNombre} ${c.SegundoNombre || ""} - ${c.RazonSocial || ""} ${c.NroTipoDocumento || ""}`,
                            value: c.IdCliente
                        }
                    });
                    resolve(mappedClientes)
                }).catch(reject)
        })
    }

    onChangeCliente(test) {
        this.setState({
            cliente: test
        })
    }

    onChangeFecha(e) {
        const elem = e.target;
        this.setState((state, props) => {
            let newState = {...state};
            newState[elem.getAttribute('name')] = elem.value
            return newState;
        })
    }

    async fetchCotizaciones() {
        this.setState({isLoading: true})
        const idCliente = this.state.cliente && this.state.cliente.value ? this.state.cliente.value : "";
        const query = `fechaInicio=${this.state.fechaInicio}&fechaFin=${this.state.fechaFin}&idCliente=${idCliente}&estado=GENERADO`;
        let resCotizaciones = await fetch(`/api/cotizaciones/?${query}`);
        let data = await resCotizaciones.json();
        this.setState({isLoading: false, cotizaciones: data.cots})
    }

    onDetalleCotizacion(cotizacion) {
        this.props.history.push(`/cotizaciones/detalle/${cotizacion.id}`)
    }

    render() {
        return (
            <div className="container">
                <div className="row mt-3">
                    <div className="col-sm-auto">
                        Cliente
                    </div>
                    <div className="col-sm">
                        <AsyncSelect
                            defaultOptions={true}
                            onChange={this.onChangeCliente}
                            value={this.state.cliente}
                            loadOptions={this.searchClients}
                            isClearable={true}
                            isLoading={this.state.isLoading}
                        />
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-sm-auto">
                        Fecha inicio
                    </div>
                    <div className="col-sm">
                        <input onChange={this.onChangeFecha} type="date" disabled={this.state.isLoading}
                               name="fechaInicio" className="form-control"
                               value={this.state.fechaInicio}/>
                    </div>
                    <div className="col-sm-auto">
                        Fecha fin
                    </div>
                    <div className="col-sm">
                        <input onChange={this.onChangeFecha} type="date" disabled={this.state.isLoading}
                               name="fechaFin" className="form-control"
                               value={this.state.fechaFin}/>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-sm">
                        <button onClick={this.fetchCotizaciones} className="btn btn-outline-primary">Filtrar</button>
                    </div>
                    <div className="col-sm">
                        <a className="float-right" href="#" onClick={e => {
                            e.preventDefault();
                            this.props.history.push('/cotizaciones/crear')
                        }}>
                            Crear cotización
                        </a>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-12">
                        <ReactTable
                            data={this.state.cotizaciones}
                            filterable
                            columns={[
                                {
                                    columns: [
                                        {
                                            Header: "Serie-Correlativo",
                                            id: "serie",
                                            width: "80",
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["id"]}),
                                            filterable: true,
                                            Cell: (d) => `C-${d.original.id}`
                                        },
                                        {
                                            Header: "Cliente",
                                            id: "razonSocial",
                                            width: "180",
                                            accessor: d => d.razonSocial,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["razonSocial"]}),
                                            filterable: true
                                        },
                                        {
                                            Header: "Importe total",
                                            id: "total",
                                            width: "150",
                                            filterable: true,
                                            Cell: (d) => decimalAdjust('floor', d.original.total, -2)

                                        },
                                        {
                                            Header: "Abreviatura",
                                            id: "Abreviatura",
                                            width: "100",
                                            accessor: d => d.Abreviatura,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["Abreviatura"]}),
                                            filterable: false
                                        },
                                        {
                                            Header: "Simbolo",
                                            id: "Simbolo",
                                            width: "100",
                                            accessor: d => d.Simbolo,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["Simbolo"]}),
                                            filterable: false
                                        },
                                        {
                                            Header: "Acciones",
                                            width: "300",
                                            filterable: false,
                                            Cell: (d) => {
                                                return (
                                                    <div>
                                                        <button onClick={() => this.onDetalleCotizacion(d.original)}
                                                                className="btn btn-outline-secondary"
                                                                disabled={this.state.isLoading}>
                                                            Detalle
                                                        </button>
                                                    </div>
                                                )
                                            }
                                        }
                                    ]
                                }
                            ]}
                        />
                    </div>
                </div>

            </div>
        )
    }
}
