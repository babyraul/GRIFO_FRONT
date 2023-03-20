import React from "react";
import {BotonAdd, BotonRegistrar, BotonCerrarCajaLetras} from "../Plantillas/Botones";
import ListMovimientos from "../movimientosCaja/ListaMovimientosPorTurno";
import Modal from "../Modal";
import {notificarError} from "../Almacenes/AlmacenNotify";
import TurnoCierre from "./TurnoCierre";
import _ from 'lodash';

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
        this.onSubmitHandler = this.onSubmitHandler.bind(this);
        this.handleChangeTipoMovimiento = this.handleChangeTipoMovimiento.bind(this);
        this.handleClickNuevoCierre = this.handleClickNuevoCierre.bind(this);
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
        await this.obtenerMovimientos();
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


    handleChangeTipoMovimiento(e) {
        this.setState({
            TipoMovimiento: e.target.value
        })
    }

    // getBotonTipoComprobante(tipoMovimiento, NombreDocSunat) {
    //     if (tipoMovimiento === "Entrada")
    //         return (
    //             <button
    //                 type="button"
    //                 className={
    //                     this.state.TipoMovimiento === tipoMovimiento
    //                         ? "preventa__tipo--comprobante--item--active"
    //                         : "preventa__tipo--comprobante--item"
    //                 }
    //                 name="TipoMovimiento"
    //                 onClick={this.handleChangeTipoMovimiento}
    //                 value="Entrada"
    //             >
    //                 {NombreDocSunat}
    //             </button>
    //         )
    //     else
    //         return (
    //             <button
    //                 type="button"
    //                 className={
    //                     this.state.TipoMovimiento === tipoMovimiento
    //                         ? "preventa__tipo--comprobante--item--active"
    //                         : "preventa__tipo--comprobante--item"
    //                 }
    //                 name="TipoMovimiento"
    //                 onClick={this.handleChangeTipoMovimiento}
    //                 value="Salida"
    //             >
    //                 {NombreDocSunat}
    //             </button>
    //         )

    // }
    getBotonTipoComprobante(tipoMovimiento, NombreDocSunat) {
        return (
            <div className="mt-2 seccion-sucursal-m-2">
                <label htmlFor="TipoMovimiento">Tipo de Movimiento</label>
                <select
                    id="TipoMovimiento"
                    name="TipoMovimiento"
                    className="select-search-box__search"
                    value={this.state.TipoMovimiento}
                    onChange={this.handleChangeTipoMovimiento}
                >
                    <option value="Entrada" selected={this.state.TipoMovimiento === 'Entrada'} className="select-search-box__options">Entrada</option>
                    <option value="Salida" selected={this.state.TipoMovimiento === 'Salida'} className="select-search-box__options">Salida</option>
                </select>
            </div>
        );
    }

    handleClickNuevoCierre(e) {
        this.setState({
            modalIsOpenCierre: true
        })
    }


    render() {
        const {extImg, idTurno, idCaja} = this.props;

        return (
            <section className="ventas-fpay-section-vh cienvh">
                <div className="preventa__container2">
                    <div className="container mt-5">
                        <div className="encabezado">
                            <BotonCerrarCajaLetras
                                    className="mt-1 w-100" onClick={this.handleClickNuevoCierre}
                                    title="Cerrar Caja"/>
                            <div className="preventa__tipo--comprobante">
                                {this.getBotonTipoComprobante("Entrada", "Entrada")}
                                {/* {this.getBotonTipoComprobante("Salida", "Salida")}                                */}
                            </div>
                            <div className="preventa__tipo--comprobante">
                                <form onSubmit={this.onSubmitHandler} className="d-flex justify-content-center w-100">
                                    <div className="almacenDiv w-100">
                                        <b className="">Monto:</b>
                                        <div className="input__Almacen">
                                            <input className="input__linea pl-2" name="Monto"
                                                   onChange={this.handleChange}
                                                   onFocus={(e) => e.target.select()}
                                                   type="number" step="any" min="0.01"
                                                   value={this.state.Monto}>
                                            </input>
                                        </div>
                                        <div className="input__Almacen">
                                            <b className="">Observación:</b>
                                            <div className="input__Almacen">
                                                <input className="input__linea pl-2" onChange={this.handleChange}
                                                       name="Observacion"
                                                       value={this.state.Observacion}/>
                                            </div>
                                            <div align="right" className="pt-3 pb-3">
                                                <BotonRegistrar className="mt-2 mb-2"/>
                                            </div>
                                        </div>
                                        {this.state.isLoading ? 'Cargando' : <ListMovimientos movs={this.state.movs}/>}
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                <Modal
                    isOpen={this.state.modalIsOpenCierre} onClose={this.handleCloseModalCierre}
                    title="CERRAR CAJA"
                >
                    <TurnoCierre extImg={extImg} idTurno={idTurno} idCaja={idCaja}
                                 movsCaja={this.state.movs} montoInicial={this.props.montoInicial}/>
                </Modal>
            </section>
        )
    }
}
