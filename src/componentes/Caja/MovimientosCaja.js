import React from "react";
import {BotonAdd} from "../Plantillas/Botones";
import ListMovimientos from "../movimientosCaja/ListaMovimientosPorTurno";
import Modal from "../Modal";
import {notificarError} from "../Almacenes/AlmacenNotify";
import Notify from "../Notify";
import TurnoCierre from "./TurnoCierre";

export default class MovimientosCaja extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            movs: [],
            isLoading: false,
            doReload: false,
            TipoMovimiento: 'Entrada',
            Monto: 0,
            Observacion: '',
            modalIsOpen: false,
            modalIsOpenCierre: false,
        }
        this.handleCloseModalCierre = this.handleCloseModalCierre.bind(this);
    }

    async componentDidMount() {
        this.setState({isLoading: true})
        await this.obtenerMovimientos();
        this.setState({isLoading: false})
    }

    async obtenerMovimientos() {
        try {
            const response = await fetch(`/api/cajas/`);
            const data = await response.json();
            this.setState({movs: data.movCajas})
        } catch (error) {
            notificarError("No se pudieron cargar los movimientos de caja.")
        }
    }

    async onSubmitHandler(e) {
        e.preventDefault()
        this.setState({isLoading: true})
        await this.addMovimientoCaja()
        this.setState({isLoading: false})
    }

    async addMovimientoCaja() {
        try {
            const res = await fetch(`/api/cajas/addMov`, {
                method: 'POST',
                body: JSON.stringify({
                    TipoMovimiento: this.state.TipoMovimiento,
                    Monto: this.state.Monto,
                    Saldo: 0,
                    MontoFinalEfectivoSistema: 0,
                    Observacion: this.state.Observacion
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
        } catch (err) {
            notificarError('No se pudo agregar el movimiento de caja.')
        }
    }

    handleChange = (e) => {
        const {name, value} = e.target
        this.setState({
            [name]: e.target.getAttribute('type') === 'number' ? (_.isNumber(Number(value)) ? value : 0) : value
        })
    }

    handleCloseModalCierre() {
        this.setState({modalIsOpenCierre: false})
    }

    CerrarTurno = async (e) => {
        e.preventDefault();
        if (this.state.MontoFinalEfectivoFisico === 0 && this.state.ArqueoShow === false && this.state.MontoInicial !== 0) {
            return Notify("El monto físico no puede ser cero, por favor ingresar al arqueo de caja e ingresar la cantidad solicitada", "warning", 4000)
        } else if (this.state.MontoFinalEfectivoFisico === 0 && this.state.ArqueoShow === true && this.state.MontoInicial !== 0) {
            return Notify("El monto físico no puede ser cero, por favor ingresar la cantidad solicitada", "warning", 3000)
        }
        let pdf = await this.handleSavePDF();
        try {
            const res = await fetch(`/api/cajas/cierre/turno`, {
                method: 'PUT',
                body: JSON.stringify({
                    MontoFinalEfectivoSistema: this.state.MontoFinalEfectivoSistema,
                    MontoFinalTarjetaMasterCardSistema: this.state.MontoFinalTarjetaMasterCardSistema,
                    MontoFinalTarjetaVisaSistema: this.state.MontoFinalTarjetaVisaSistema,
                    MontoFinalTarjetaAmericanSistema: this.state.MontoFinalTarjetaAmericanSistema,
                    MontoFinalOtraTarjetaSistema: this.state.MontoFinalOtraTarjetaSistema,

                    MontoFinalEfectivoFisico: this.state.MontoFinalEfectivoFisico,
                    MontoFinalTarjetaMasterCardFisico: this.state.MontoFinalTarjetaMasterCardFisico,
                    MontoFinalTarjetaVisaFisico: this.state.MontoFinalTarjetaVisaFisico,
                    MontoFinalTarjetaAmericanFisico: this.state.MontoFinalTarjetaAmericanFisico,
                    MontoFinalOtraTarjetaFisico: this.state.MontoFinalOtraTarjetaFisico,
                    MontoFinalCreditoSistema: this.state.MontoFinalCreditoSistema,
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
        } catch (err) {
            console.log(err)
        }

        this.reiniciarParaApertura()
    }

    render() {
        const {extImg, IdCaja, IdTurno,} = this.props;

        return (
            <React.Fragment>
                <form onSubmit={this.onSubmitHandler} className="d-flex justify-content-center">
                    <div className="almacenDiv">
                        <b className="ml-4">Monto:</b>
                        <div className="input__Almacen">
                            <input className="input__linea" name="Monto" isNumber={true}
                                   onChange={this.handleChange}
                                   onFocus={(e) => e.target.select()}
                                   type="number" step="any" min="0.01"
                                   value={this.state.Monto}>
                            </input>
                        </div>
                        <div className="input__Almacen">
                            <b className="ml-4">Observación:</b>
                            <div className="input__Almacen">
                                <input className="input__linea" onChange={this.handleChange} name="Observacion"
                                       value={this.state.Observacion}/>
                            </div>
                            <div align="right">
                                <BotonAdd className="mt-2 mb-2"/>
                            </div>
                        </div>
                        {this.state.isLoading ? 'Cargando' : <ListMovimientos movs={this.state.movs}/>}
                    </div>
                </form>

                <Modal
                    isOpen={this.state.modalIsOpenCierre} onClose={this.handleCloseModalCierre}
                    title="CERRAR CAJA"
                >
                    <TurnoCierre
                        handleChange={this.handleChange}
                        CerrarTurno={this.CerrarTurno}
                        handleChangeArqueo={this.handleChangeArqueo}
                        CalcularArqueo={this.CalcularArqueo}
                    />
                </Modal>
            </React.Fragment>
        )
    }
}
