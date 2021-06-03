import React from "react";
import {BOLETA, calcularTotales, decimalAdjust, FACTURA, ICBPER, TIPO_STOCK, TRIBUTO} from "../../Global";
import {calcTotalDetVenta, extractTwoDecimalsForNumber, setValorUnitario} from "../../helpers/calcularVenta";
import AsyncSelect from "react-select/async/dist/react-select.esm";
import {
    FindPrecioEspecial,
    FindPrecioFamiliar,
    FindPrecioMenor,
    GetPrecioCosto
} from "../../componentes/Preventas/PreciosPreventa";
import {notificationPrecioMenorAICBPER} from "../../componentes/Preventas/PreVentaNotify";
import Noty from "noty";
import {notificarError} from "../../componentes/Almacenes/AlmacenNotify";

export default class ProcessVale extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isLoading: false,
            ventas: [],
            detalles: [],
            payload: {},
            Gravado: 0,
            Inafecto: 0,
            Exonerado: 0,
            IGVPreventa: 0,
            Gratuitas: 0,
            totalMonto: 0,
            ICBPERPreventa: 0,
            redondeo: 0,
            idTipoDoc: null
        }
        this.idsVales = props.match.params.idsVales;
        this.montoTotalDetalle = this.montoTotalDetalle.bind(this);
        this.onChangeCliente = this.onChangeCliente.bind(this);
    }

    searchClients(query) {
        return new Promise((resolve, reject) => {
            fetch(`/api/clientes/buscar/?query=${query}`)
                .then(r => r.json())
                .then(clientes => {
                    const mappedClientes = clientes.map(c => {
                        return {
                            label: `${c.PrimerNombre} ${c.SegundoNombre || ""} - ${c.RazonSocial || ""} ${c.NroTipoDocumento || ""}`,
                            value: c.IdCliente,
                            numDoc: c.NroTipoDocumento
                        }
                    });
                    resolve(mappedClientes)
                }).catch(reject)
        })
    }

    componentDidMount() {
        this.setState({isLoding: true})
        fetch(`/api/vales/get-vales?idsVales=${this.idsVales}`)
            .then(res => res.json())
            .then(ventas => {
                let tmpDets = [];
                ventas.forEach(v => v.detsVentas.forEach(dv => tmpDets.push(dv)))
                let dets = this.getNonRepeatedDets(tmpDets);
                let mappedDets = dets.map(dp => ({
                    ...dp,
                    IdTipoStock: dp.IdTipoStock,
                    IdPrecioPlantilla: dp.IdPrecioPlantilla,
                    Simbolo: dp.Simbolo,
                    Tributos: dp.Tributos,
                    TasaISC: dp.TasaISC,
                    PrecioEspecial: FindPrecioEspecial([], dp),
                    PrecioFamiliar: FindPrecioFamiliar([], dp),
                    PrecioCosto: GetPrecioCosto([], dp),
                    PrecioMenor: FindPrecioMenor([], dp),
                    checked: dp.Gratuito === 1,
                    IdUnidad: dp.IdUnidad,
                    oldPrecios: [],
                    Total: dp.Cantidad * dp.PrecioVenta
                }))
                this.montoTotalDetalle(mappedDets)
                this.setState({detalles: mappedDets})
            })
            .finally(() => this.setState({isLoading: false}))
    }


    getNonRepeatedDets(dets) {
        let sumados = [];
        for (let i = 0; i < dets.length; i++) {
            let sumado = sumados.find(f => String(f.IdPresentacion) === String(dets[i].IdPresentacion))
            if (!sumado) {
                dets[i].idsVentas = dets.filter(d => String(d.IdPresentacion) === String(dets[i].IdPresentacion))
                    .map(d => d.IdPreventa)
                dets[i].idsDets = dets.filter(d => String(d.IdPresentacion) === String(dets[i].IdPresentacion))
                    .map(d => d.IdDetallePreventa)
                dets[i].Cantidad = dets.filter(d => String(d.IdPresentacion) === String(dets[i].IdPresentacion))
                    .map(d => d.Cantidad).reduce((a, b) => a + b, 0);
                sumados.push(dets[i]);
            }
        }
        return sumados;
    }

    montoTotalDetalle(items) {
        const itemsTmp = [...items];
        const totales = calcularTotales(itemsTmp);
        this.setState({
            Gravado: extractTwoDecimalsForNumber(decimalAdjust('floor', totales.gravados, -3)),
            Inafecto: extractTwoDecimalsForNumber(totales.inafectos),
            Exonerado: extractTwoDecimalsForNumber(totales.exonerados),
            IGVPreventa: extractTwoDecimalsForNumber(totales.gravados * 0.18),
            Gratuitas: extractTwoDecimalsForNumber(totales.gratuitos),
            totalMonto: totales.totalRedondeado,
            ICBPERPreventa: extractTwoDecimalsForNumber(totales.icbper),
            redondeo: totales.redondeo
        })
    }

    onChangeCliente(test) {
        this.setState({
            cliente: test,
            idTipoDoc: test.numDoc.length === 8 ? BOLETA : FACTURA,
        })
    }

    InputPrecioVentaChange(event, item) {
        this.precioVentaChange(event.target.value, item);
    }

    precioVentaChange(val, item) {
        const listaItems = [...this.state.detalles]
        const key = listaItems.indexOf(item)
        const value = val;
        const itemcalculo = this.getItemCalculo(item);

        listaItems[key].oldPrecios.push(listaItems[key].PrecioVenta);

        if (listaItems[key].Tributos.includes(TRIBUTO.ICBPER)) {
            if (value >= ICBPER) {
                listaItems[key].PrecioVenta = value
                listaItems[key].ValorUnitario = setValorUnitario(itemcalculo)
                listaItems[key].Total = calcTotalDetVenta(listaItems[key].Cantidad, listaItems[key].PrecioVenta, listaItems[key].Descuento)
                this.setState({detalles: listaItems})
            } else
                notificationPrecioMenorAICBPER()
        } else {
            if (value >= 0) {
                listaItems[key].PrecioVenta = value
                listaItems[key].ValorUnitario = setValorUnitario(itemcalculo)
                listaItems[key].Total = calcTotalDetVenta(listaItems[key].Cantidad, value, listaItems[key].Descuento)
                this.setState({detalles: listaItems})
            } else {
                listaItems[key].PrecioVenta = value
                this.setState({detalles: listaItems})
            }
        }
    }

    getItemCalculo(item) {
        return {
            "PrecioVenta": item.PrecioVenta,
            "Tributos": item.Tributos,
            "TasaISC": item.TasaISC,
            "Cantidad": item.Cantidad,
            "Gratuito": item.Gratuito,
            "Descuento": item.Descuento
        }
    }

    async onBlurInputPrecio(e, item) {
        const {value} = e.target;
        if (value < item.PrecioCosto) {
            new Noty({
                type: "warning",
                theme: "bootstrap-v4",
                layout: "topCenter",
                text: `El precio ingresado es menor al precio de costo`,
                timeout: 1500
            }).show()
            let precio = item.oldPrecios.reverse().find(g => Number(g) >= Number(item.PrecioCosto));
            this.precioVentaChange(precio || item.PrecioCosto, item)
        } else {
            this.setState({isLoading: true});
            this.montoTotalDetalle(this.state.detalles)

            for (let i = 0; i < item.idsVentas.length; i++) {
                await this.ActualizarPreventaMontoInDB(item.idsVentas[i]);
                await this.ActualizarValeMontoInDB(item.idsVentas[i]);

                for (let j = 0; j < item.idsDets.length; j++) {
                    await this.ActualizarDetallePreventa(item, item.idsVentas[i], item.idsDets[j]);
                    await this.ActualizarDetalleVale(item, item.idsVentas[i]);
                }
            }

            this.setState({isLoading: false});
        }
    }

    async ActualizarValeMontoInDB(idVenta) {
        try {
            await fetch(`/api/vales/update-monto-vale/?idVenta=${idVenta}`, {
                method: "PUT",
                body: JSON.stringify({
                    total: this.state.totalMonto
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
        } catch (error) {
            this.setState({error: error});
        }
    }

    async ActualizarPreventaMontoInDB(idVenta) {
        try {
            await fetch(`/api/preVentas/PreventaUpdateMonto/${idVenta}`, {
                method: "PUT",
                body: JSON.stringify({
                    Total: this.state.totalMonto
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
        } catch (error) {
            this.setState({error: error});
        }
    }

    async ActualizarDetallePreventa(item, idVenta, idDetPreventa) {
        try {
            await fetch(`/api/preVentas/editDet/${idDetPreventa}`, {
                method: "PUT",
                body: JSON.stringify({
                    IdPreventa: idVenta,
                    IdStock: item.IdStock,
                    IdPresentacion: item.IdPresentacion,
                    Cantidad: item.Cantidad,
                    Total: item.Total,
                    PrecioVenta: item.PrecioVenta,
                    Precio: item.PrecioReferencial,
                    ValorUnitario: item.ValorUnitario,
                    Descuento: item.Descuento,
                    Gratuito: item.Gratuito,
                    IdAfectacionIgv: item.IdAfectacionIgv
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })

        } catch (error) {
            this.setState({
                error: error,
            });
        }
    }

    async ActualizarDetalleVale(item, idVenta) {
        try {
            await fetch(`/api/vales/edit-det-vale?idVenta=${idVenta}&idPres=${item.IdPresentacion}`, {
                method: "PUT",
                body: JSON.stringify({
                    cantidad: item.Cantidad,
                    total: item.Total,
                    precioVenta: item.PrecioVenta,
                    precio: item.PrecioReferencial,
                    valorUnitario: item.ValorUnitario,
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })

        } catch (error) {
            this.setState({
                error: error,
            });
        }
    }

    render() {
        const {idTipoDoc, detalles, isLoading} = this.state;

        return (
            <div className="container">
                <div className="form-group mt-3">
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
                </div>
                <div className="form-group">
                    <div className="col-sm-auto">
                        Tipo de
                        documento: {idTipoDoc ? (idTipoDoc === BOLETA ? 'Boleta' : 'Factura') : 'Seleccione un cliente'}
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-12">
                        <table className="table table-hover">
                            <thead>
                            <tr>
                                <td>Presentación</td>
                                <td>Cantidad</td>
                                <td>Precio venta</td>
                                <td>Total</td>
                            </tr>
                            </thead>
                            <tbody>
                            {detalles.map((d) => {
                                return (
                                    <tr key={d.IdPresentacion}>
                                        <td>
                                            {d.descripcion} {d.unidadMedida}
                                        </td>
                                        <td>
                                            {d.Cantidad}
                                        </td>
                                        <td>
                                            <input disabled={isLoading}
                                                   onBlur={e => this.onBlurInputPrecio(e, d)}
                                                   onChange={e => this.InputPrecioVentaChange(e, d)} type="number"
                                                   value={extractTwoDecimalsForNumber(d.PrecioVenta)}/>
                                        </td>
                                        <td>
                                            {d.Simbolo}
                                            {extractTwoDecimalsForNumber(d.Total)}
                                        </td>
                                    </tr>
                                )
                            })}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-auto">
                        {parseFloat(this.state.Gravado) > 0 ?
                            <p>
                                Gravado{" "}
                                <strong>
                                    {this.state.Gravado}
                                </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="col-sm-auto">
                        {parseFloat(this.state.Inafecto) > 0 ?
                            <p>
                                Inafecto{" "}
                                <strong>
                                    {this.state.Inafecto}
                                </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="col-sm-auto">
                        {parseFloat(this.state.Exonerado) > 0 ?
                            <p>
                                Exonerado{" "}
                                <strong>
                                    {this.state.Exonerado}
                                </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="col-sm-auto">
                        {parseFloat(this.state.Gratuitas) > 0 ?
                            <p>
                                Gratuitas{" "}
                                <strong>
                                    {this.state.Gratuitas}
                                </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="col-sm-auto">
                        {parseFloat(this.state.ICBPERPreventa) > 0 ?
                            <p>
                                ICBPER{" "}
                                <strong>
                                    {this.state.ICBPERPreventa}
                                </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="col-sm-auto">
                        {parseFloat(this.state.IGVPreventa) > 0 ?
                            <p>
                                IGV{" "}
                                <strong>
                                    {this.state.IGVPreventa}
                                </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="col-sm-auto">
                        {parseFloat(this.state.redondeo) > 0 ?
                            <p>
                                Redondeo <strong>
                                {decimalAdjust('floor', this.state.redondeo, -2)}
                            </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="col-sm-auto">
                        <span>Total {this.state.totalMonto
                            .toLocaleString('en-GB', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                    </div>
                </div>
            </div>
        );
    }
}
