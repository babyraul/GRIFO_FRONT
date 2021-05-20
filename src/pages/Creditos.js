import React, {Component} from "react";
import AsyncSelect from 'react-select/async';
import moment from "moment";
import Noty from "noty";
import {VALE} from "../Global";
import ReactTable from "react-table";
import matchSorter from "match-sorter";

export default class Creditos extends Component {

    constructor(props) {
        super(props);
        this.state = {
            fechaInicio: moment(new Date()).format('YYYY-MM-DD'),
            fechaFin: moment(new Date()).format('YYYY-MM-DD'),
            cliente: {},
            isLoading: false,
            tipoDoc: "1",
            deudas: []
        }
        this.searchClients = this.searchClients.bind(this);
        this.onChangeCliente = this.onChangeCliente.bind(this);
        this.onChangeFecha = this.onChangeFecha.bind(this);
        this.buscarDeudas = this.buscarDeudas.bind(this);
    }

    searchClients(query) {
        return new Promise((resolve, reject) => {
            fetch(`/api/clientes/buscar/?query=${query}`)
                .then(r => r.json())
                .then(clientes => {
                    const mappedClientes = clientes.map(c => {
                        return {
                            label: `${c.PrimerNombre} ${c.SegundoNombre} - ${c.RazonSocial} ${c.NroTipoDocumento}`,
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

    async buscarDeudas() {
        this.setState({isLoading: true})
        const isValid = this.state.fechaInicio.length && this.state.fechaInicio.length && this.state.cliente.value;
        if (isValid)
            await this.fetchDeudas();
        else
            new Noty({
                type: "warning",
                theme: "bootstrap-v4",
                layout: "topCenter",
                text: `Los datos ingresados son inválidos`,
                timeout: 1500
            }).show();
        this.setState({isLoading: false});
    }

    async fetchDeudas() {
        if (this.state.tipoDoc === "1")
            await this.fetchDeudasBoletasYFacturas();
        else {
        }
    }

    async fetchDeudasBoletasYFacturas() {
        const query = `fechaInicio=${this.state.fechaInicio}&fechaFin=${this.state.fechaFin}&idCliente=${this.state.cliente.value}`;
        let resDeudas = await fetch(`/api/creditos/boletas-facturas?${query}`);
        let deudas = await resDeudas.json();
        this.setState({deudas: deudas})
    }

    render() {
        return (
            <div style={{"margin-left": "50px", "margin-right": "50px"}}>
                <div className="row mt-3">
                    <div className="col-sm-auto">
                        Fecha
                    </div>
                    <div className="col-sm">
                        <input type="date" onChange={this.onChangeFecha} name='fechaInicio' className="form-control"
                               value={this.state.fechaInicio}/>
                    </div>
                    <div className="col-sm-auto">
                        entre
                    </div>
                    <div className="col-sm">
                        <input type="date" onChange={this.onChangeFecha} name='fechaFin' className="form-control"
                               value={this.state.fechaFin}/>
                    </div>
                </div>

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
                        />
                    </div>
                    <div className="col-sm-auto">
                        Tipo documento
                    </div>
                    <div className="col-sm">
                        <select className="form-control" value={this.state.tipoDoc}
                                onChange={e => this.setState({tipoDoc: e.target.value})}>
                            <option value="1">Facturas o boletas</option>
                            <option value="0">Vales</option>
                        </select>
                    </div>
                </div>

                <div className="row mt-3">
                    <div className="col-sm-12">
                        <button disabled={this.state.isLoading} onClick={this.buscarDeudas}
                                className="btn btn-outline-primary">Buscar
                        </button>
                    </div>
                </div>

                <div className="row mt-3">
                    <div className="col-sm-12">
                        <ReactTable
                            data={this.state.deudas}
                            filterable
                            columns={[
                                {
                                    columns: [
                                        {
                                            Header: "Código",
                                            id: "IdRegistroVenta",
                                            width: "80",
                                            accessor: d => d.IdRegistroVenta,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["IdRegistroVenta"]}),
                                            filterable: true
                                        },
                                        {
                                            Header: "Razón social",
                                            id: "datos",
                                            width: "180",
                                            accessor: d => d.datos,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["datos"]}),
                                            filterable: true
                                        },
                                        {
                                            Header: "Serie-Correlativo",
                                            id: "numSerie",
                                            width: "150",
                                            accessor: d => d.numSerie,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["numSerie"]}),
                                            filterable: true
                                        },
                                        {
                                            Header: "Importe total",
                                            id: "Total",
                                            width: "150",
                                            accessor: d => d.Total,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["Total"]}),
                                            filterable: true
                                        },
                                        {
                                            Header: "Cant. Cuotas",
                                            id: "cantPagos",
                                            width: "100",
                                            accessor: d => d.cantPagos,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["cantPagos"]}),
                                            filterable: true
                                        },
                                        {
                                            Header: "Saldo",
                                            id: "saldo",
                                            width: "100",
                                            accessor: d => d.saldo,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["saldo"]}),
                                            filterable: true
                                        },
                                        {
                                            Header: "Estado",
                                            id: "estado",
                                            width: "100",
                                            accessor: d => d.estado,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["estado"]}),
                                            filterable: true
                                        },
                                        {
                                            Header: "Acciones",
                                            width: "300",
                                            filterable: false,
                                            Cell: (d) => {
                                                if (d.estado === "Anulado")
                                                    return "Sin opciones"
                                                return (
                                                    <div>
                                                        <button className="btn btn-outline-secondary">Realizar pago
                                                        </button>
                                                        <button className="btn btn-outline-info">Detalles</button>
                                                        <button className="btn btn-outline-info">Notas de crédito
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
        );
    }
}
