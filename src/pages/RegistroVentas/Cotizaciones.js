import React from "react";
import moment from "moment";
import AsyncSelect from "react-select/async/dist/react-select.esm";
import ReactTable from "react-table";
import matchSorter from "match-sorter";
import {calculateCotizaciones, decimalAdjust} from "../../Global";
import printA4 from "../../helpers/A4";
import {
    FindPrecioEspecial,
    FindPrecioFamiliar,
    FindPrecioMenor,
    GetPrecioCosto, getPrecioPorMayor
} from "../../componentes/Preventas/PreciosPreventa";
import {extractTwoDecimalsForNumber} from "../../helpers/calcularVenta";
import printTicket from "./Ticket";
import {warn} from "recharts/lib/util/LogUtils";

export default class Cotizaciones extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            fechaInicio: moment(new Date()).format('YYYY-MM-DD'),
            fechaFin: moment(new Date()).format('YYYY-MM-DD'),
            cliente: {},
            isLoading: false,
            cotizaciones: [],
            extImg: 'png'
        }

        this.onChangeCliente = this.onChangeCliente.bind(this);
        this.onChangeFecha = this.onChangeFecha.bind(this);
        this.fetchCotizaciones = this.fetchCotizaciones.bind(this);
        this.onPrintPdf = this.onPrintPdf.bind(this);
        this.onPrintTicket = this.onPrintTicket.bind(this);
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
        this.setState({isLoading: false, cotizaciones: data.cots, extImg: data.extImg})
    }

    onDetalleCotizacion(cotizacion) {
        this.props.history.push(`/cotizaciones/detalle/${cotizacion.id}`)
    }

    onExportarCotizacion(cotizacion) {

    }

    async onPrintPdf(cotizacion) {
        this.setState({isLoading: true})
        const [venta, detsProd] = await this.fetchAndMappData(cotizacion);
        await printA4(detsProd, venta, this.state.extImg);
        this.setState({isLoading: false})
    }

    async onPrintTicket(cotizacion) {
        this.setState({isLoading: true})
        const [venta, detsProd] = await this.fetchAndMappData(cotizacion);
        await printTicket(detsProd, venta, this.state.extImg);
        this.setState({isLoading: false})
    }

    onSendEmail(cotizacion) {

    }

    async fetchAndMappData(cotizacion) {
        let res = await fetch(`/api/cotizaciones/detalles/${cotizacion.id}`)
        let data = await res.json();
        let detsProd = data.dets.map((dp, i) => ({
            ...dp,
            PrecioVenta: dp.precioVenta,
            IdTipoStock: dp.IdTipoStock,
            Tributos: dp.Tributos,
            TasaISC: dp.TasaISC,
            PrecioEspecial: FindPrecioEspecial([], dp),
            PrecioFamiliar: FindPrecioFamiliar([], dp),
            PrecioCosto: GetPrecioCosto([], dp),
            PrecioMenor: FindPrecioMenor([], dp),
            oldPrecios: [],
            precioMayor: getPrecioPorMayor([], dp),
            Cantidad: dp.cantidad,
            Total: dp.total,
            Importe: dp.total,
            Unidad: dp.unidadMedida,
            Descuento: 0,
            Indice: i + 1,
        }))

        const totales = calculateCotizaciones(detsProd);

        let venta = {
            ...cotizacion,
            FechaEmision: cotizacion.fechaEmision,
            RazonSocial: cotizacion.razonSocial,
            Descripcion: "Cotización",
            Serie: cotizacion.serie,
            NumeroComprobante: cotizacion.id,
            Redondeo: totales.redondeo,
            Gravadas: totales.gravados,
            Exoneradas: totales.exonerados,
            Inafectas: totales.inafectos,
            ICBPER: totales.icbper,
            IGV: extractTwoDecimalsForNumber(totales.gravados * 0.18),
            Exportacion: 0,
            Total: totales.total,
            Direccion: cotizacion.Direccion || "",
            Gratuitas: 0,
            ISC: 0,
            IVAP: 0,
            DescuentoTotal: 0,
            TotalRedondeo: totales.totalRedondeado,
        }

        return [venta, detsProd];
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
                        <button onClick={this.fetchCotizaciones} disabled={this.state.isLoading}
                                className="btn btn-outline-primary">
                            Filtrar
                        </button>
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

                <div className="row mt-3">
                    <div className="col-sm-12">
                        <ReactTable
                            data={this.state.cotizaciones}
                            filterable
                            columns={[
                                {
                                    columns: [
                                        {
                                            Header: "Serie-Correlativo",
                                            id: "serieNum",
                                            width: "180",
                                            accessor: d => d.serieNum,
                                            filterMethod: (filter, rows) => matchSorter(rows, filter.value, {keys: ["serieNum"]}),
                                            filterable: true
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
                                            Header: "Acciones",
                                            width: "400",
                                            filterable: false,
                                            Cell: (d) => {
                                                return (
                                                    <div className="btn btn-group">
                                                        <button onClick={() => this.onDetalleCotizacion(d.original)}
                                                                className="btn btn-outline-info"
                                                                disabled={this.state.isLoading}>
                                                            Detalle
                                                        </button>
                                                        <button onClick={() => this.onPrintPdf(d.original)}
                                                                className="btn btn-outline-danger"
                                                                disabled={this.state.isLoading}>
                                                            PDF
                                                        </button>
                                                        <button onClick={() => this.onPrintTicket(d.original)}
                                                                className="btn btn-outline-dark"
                                                                disabled={this.state.isLoading}>
                                                            Ticket
                                                        </button>
                                                        <button onClick={() => this.onSendEmail(d.original)}
                                                                className="btn btn-outline-secondary"
                                                                disabled={this.state.isLoading}>
                                                            Eviar Correo cliente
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
