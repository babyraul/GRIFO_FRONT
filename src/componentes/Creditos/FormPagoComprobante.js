import React from "react";
import moment from "moment";
import {CREDITO, decimalAdjust} from "../../Global";
import {isNumber, showErrorMsg} from "../../helpers/validators";

export default class FormPagoComprobante extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isLoading: false,
            payload: {},
            tiposPago: ['efectivo', 'tarjeta'],
            pagos: [...props.deuda.pagos]
        }
        this.onChangeFields = this.onChangeFields.bind(this);
        this.onProcesarHanler = this.onProcesarHanler.bind(this);
        this.onAddPagosHandler = this.onAddPagosHandler.bind(this);
        this.onEliminarPagoHandler = this.onEliminarPagoHandler.bind(this);
    }

    onChangeFields(e, pagoItem) {
        let pagos = [...this.state.pagos];
        let pago = pagos.find(p => p.IdPago === pagoItem.IdPago);
        pago[e.target.getAttribute('name')] = e.target.value;
        pago.capital = pago.Monto - pago.TotalPagado
        this.setState({pagos: pagos})
    }

    async onProcesarHanler(e, p) {
        if (isNumber(p.TotalPagado) && p.TotalPagado > 0) {
            await this.procesarPago(p);
        } else
            showErrorMsg("El total pagado tiene que ser un número mayor que 0.")
    }

    async procesarPago(p) {
        let pagos = [...this.state.pagos];
        const i = pagos.indexOf(p);
        pagos[i].Estado = await this.updatePago(p);
        this.setState({pagos: pagos});
    }

    async updatePago(p) {
        this.setState({isLoading: true})
        let res = await fetch(`/api/creditos/procesar-pago?idPago=${p.IdPago}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify({
                totalPagado: p.TotalPagado,
                metodoPago: p.TipoPago,
                numMovimiento: p.NumeroMovimiento
            })
        })
        let json = await res.json();
        this.setState({isLoading: false})
        return json.estado;
    }


    async onAddPagosHandler() {
        let pago = await this.addPago();
        let pagos = [...this.state.pagos];
        pagos.push(pago);
        this.setState({pagos: pagos});
    }

    async addPago() {
        this.setState({isLoading: true})
        let res = await fetch(`/api/creditos/add-pago`, {
            method: "POST",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                idVenta: this.props.deuda.IdRegistroVenta,
                idTipoPago: CREDITO,
                monto: this.getDeuda()
            })
        })
        let json = await res.json()
        this.setState({isLoading: false})
        return {...json.pago, capital: json.pago.Monto - json.pago.TotalPagado};
    }

    async onEliminarPagoHandler(e, p) {
        let pagos = [...this.state.pagos]
        await this.deletePago(p.IdPago)
        pagos.splice(pagos.indexOf(p), 1)
        this.setState({pagos: pagos})
    }

    async deletePago(idPago) {
        this.setState({isLoading: true})
        await fetch(`/api/creditos/delete-pago?idPago=${idPago}`, {
            method: "DELETE",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        });
        this.setState({isLoading: false})
    }

    getDeuda() {
        let totalPagado = this.state.pagos
            .filter(p => p.Estado === 'PAGADO').map(p => Number(p.TotalPagado)).reduce((a, b) => a + b, 0);
        return Number(this.props.deuda.Total) - Number(totalPagado);
    }

    render() {
        const {tiposPago, pagos} = this.state;
        const totalRestante = this.getDeuda();

        if (this.state.isLoading)
            return (
                <div className="d-flex justify-content-center">
                    <div className="spinner-border" role="status">
                    </div>
                </div>
            )
        return (
            <div>
                <div className="row mt-1">
                    <div className="col-sm-auto">
                        Total restante: {decimalAdjust('floor', totalRestante, -2)}
                    </div>
                    <div className="col-sm ml-2">
                        {Number(decimalAdjust('floor', totalRestante, -2)) > 0 ? (
                            <button
                                onClick={this.onAddPagosHandler}
                                className="btn btn-outline-primary">Agregar
                            </button>
                        ) : null}
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-12">
                        <table className="table table-hover" id="TablaPagos">
                            <thead>
                            <tr>
                                <th scope="col">Fecha</th>
                                <th scope="col">Cuota</th>
                                <th scope="col">Monto cuota</th>
                                <th scope="col">Total pagado</th>
                                <th scope="col">Método de pago</th>
                                <th scope="col">Núm. Movimiento</th>
                                <th scope="col">Total pendiente</th>
                                <th scope="col">Opciones</th>
                            </tr>
                            </thead>
                            <tbody>
                            {pagos.map((p, i) => {
                                if (p.Estado === "PENDIENTE")
                                    return (
                                        <tr key={`pago-${p.IdPago}`}>
                                            <td>
                                                {moment(p.FechaPago).format('DD-MM-YYYY')}
                                            </td>
                                            <td>{i + 1}</td>
                                            <td>
                                                {decimalAdjust('floor', p.Monto, -2)}
                                            </td>
                                            <td>
                                                <input name="TotalPagado"
                                                       min={0}
                                                       onChange={(e) => this.onChangeFields(e, p)}
                                                       type="number"
                                                       value={p.TotalPagado}/>
                                            </td>
                                            <td>
                                                <select name="TipoPago"
                                                        onChange={(e) => this.onChangeFields(e, p)}>
                                                    {tiposPago.map((t, i) => <option key={`opt-pago-${i}`}
                                                                                     value={t}>{t}</option>)}
                                                </select>
                                            </td>
                                            <td>
                                                <input name="NumeroMovimiento" type="text"
                                                       onChange={(e) => this.onChangeFields(e, p)}/>
                                            </td>
                                            <td>
                                                {decimalAdjust('floor', p.capital, -2)}
                                            </td>
                                            <td>
                                                <button className="btn btn-link" disabled={this.state.isLoading}
                                                        onClick={(e) => this.onProcesarHanler(e, p)}>
                                                    Procesar
                                                </button>
                                                {i === 0 ? null : (
                                                    <button className="btn btn-link" disabled={this.state.isLoading}
                                                            onClick={(e) => this.onEliminarPagoHandler(e, p)}>
                                                        Eliminar
                                                    </button>)}
                                            </td>
                                        </tr>
                                    );
                                return (
                                    <tr key={`pago-${p.IdPago}`}>
                                        <td>{moment(p.FechaPago).format('DD/MM/YYYY')}</td>
                                        <td>{i + 1}</td>
                                        <td>{decimalAdjust('floor', p.Monto, -2)}</td>
                                        <td>{p.TotalPagado}</td>
                                        <td>{p.TipoPago}</td>
                                        <td>{p.NumeroMovimiento || ""}</td>
                                        <td>{decimalAdjust('floor', p.capital, -2)}</td>
                                        <td>-</td>
                                    </tr>
                                )
                            })}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        );
    }
}
