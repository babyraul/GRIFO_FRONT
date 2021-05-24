import React from "react";
import moment from "moment";
import {CREDITO} from "../../Global";
import {isNumber, showErrorMsg} from "../../helpers/validators";

export default class FormPagoComprobante extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isLoading: false,
            payload: {},
            tiposPago: ['efectivo', 'tarjeta'],
            totalDeuda: props.deuda.saldo,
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
        let pago = pagos.find(p => p.IdPago === p.IdPago);
        pago.Estado = await this.updatePago(p.IdPago);
        this.setState({pagos: pagos});
    }

    async updatePago(idPago) {
        this.setState({isLoading: true})
        let res = await fetch(`/api/creditos/procesar-pago?idPago=${idPago}`, {method: "POST",})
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
                monto: this.state.pagos[0].Monto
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
        let totalPagado = this.state.pagos.map()
    }

    render() {
        const {tiposPago, pagos} = this.state;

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
                        Total restante:
                    </div>
                    <div className="col-sm ml-2">
                        <button
                            onClick={this.onAddPagosHandler}
                            className="btn btn-outline-primary">Agregar
                        </button>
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
                                                {p.Monto}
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
                                                {p.capital}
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
                                        <td>{p.Monto}</td>
                                        <td>{p.TotalPagado}</td>
                                        <td>{tiposPago.find(i => i.IdTipoPago === p.IdTipoPago).Nombre}</td>
                                        <td>{p.NumeroMovimiento || ""}</td>
                                        <td>{p.capital}</td>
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
