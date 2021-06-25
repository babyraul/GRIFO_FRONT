import React from 'react';
import PageLoading from '../PageLoading.js';
import Modal from "../../componentes/Modal.js";
import VisaLogo from "../images/TarjetasLogo/Visa-LogoPequeño.png";
import MasterCardLogo from "../images/TarjetasLogo/MasterCardLogoPequeño.png";
import AmericanLogo from "../images/TarjetasLogo/AmericanExpressLogoPequeño.png";
import EfectivoLogo from "../images/TarjetasLogo/LogoEfectivo.png";
import otrasTarjetas from "../images/TarjetasLogo/otrasTarjetas.png";
import credito from "../../pages/RegistroVentas/images/credito.png";
import Doscientos from "../images/TarjetasLogo/200Pequeño.png";
import Cien from "../images/TarjetasLogo/100Pequeño.png";
import Cincuenta from "../images/TarjetasLogo/50Pequeño.png";
import Veinte from "../images/TarjetasLogo/20Pequeño.png";
import Diez from "../images/TarjetasLogo/10Pequeño.png";
import Cinco from "../images/TarjetasLogo/5Pequeño.png"
import Dos from "../images/TarjetasLogo/2Pequeño.png"
import Uno from "../images/TarjetasLogo/1Pequeño.png"
import CincuentaM from "../images/TarjetasLogo/05Pequeño.png"
import VeinteM from "../images/TarjetasLogo/02Pequeño.png"
import DiezM from "../images/TarjetasLogo/01Pequeño.png"
import ListMovimientos from "./ListaMovimientosPorTurno.js"
import Notify from '../Notify';
import jsPDF from "jspdf";
import {Style, Section} from "../../pages/RegistroVentas/ClasesImpresion.js";
import {loadLogoByRUC} from "../../helpers/funcionesGlobales";
import {
    BotonAdd,
    BotonAperturar,
    BotonCerrarCajaLetras,
    BotonCheck,
    BotonLetrasVerdeOscuro
} from "../Plantillas/Botones";
import {
    AMERICAN, CREDITO, decimalAdjust,
    EFECTIVO,
    ESTADO_CE, ESTADO_VALE, ESTADO_VENTA,
    getTiposPago,
    MASTER,
    OTROS,
    PAGO_CREDITO,
    TIPO_MOV_CAJA,
    VISA
} from "../../Global";
import MovimientosCaja from "../Caja/MovimientosCaja";


function TurnoApertura(props) {
    return null;
}

class AperturarTurnosMovcaja extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            dataTur: {
                Turno: []
            },
            //Modales
            modalIsOpen: false,
            modalIsOpenCierre: false,

            IdCaja: 0,
            dataC: {
                Cajas: []
            },

            MontoInicial: 0,
            MontoVentasEfectivoSistema: 0,
            MontoFinalCreditoSistema: 0,


            MontoFinalEfectivoSistemaTemp: '',

            //Datos del turno - CIERRE
            MontoFinalTarjetaMasterCardSistema: 0,
            MontoFinalTarjetaVisaSistema: 0,
            MontoFinalTarjetaAmericanSistema: 0,
            MontoFinalOtraTarjetaSistema: 0,


            MontoFinalTotal: 0,
            MontoEntradas: 0,
            MontoSalidas: 0,
            ObservacionApertura: '',

            //Datos del movimiento
            TipoMovimiento: 'Entrada',
            Monto: 0,
            Observacion: '',

            data: {
                movCajas: []
            },
            //Pdf
            dataPdf: {
                InfoPDF: []
            },

            loading: true,
            error: null,
            extImg: 'png',
            IdTurno: 0,
            totales: {},
            hasTurno: false,
        }
        this.verificarTurno = this.verificarTurno.bind(this)
        this.LimpiarPantalla = this.LimpiarPantalla.bind(this)
        this.ActivarMovimientos = this.ActivarMovimientos.bind(this)
        this.AperturarTurno = this.AperturarTurno.bind(this)
        this.handleOpenModal = this.handleOpenModal.bind(this);
        this.handleCloseModal = this.handleCloseModal.bind(this);
        this.handleClickNuevo = this.handleClickNuevo.bind(this);
        this.handleOpenModalCierre = this.handleOpenModalCierre.bind(this);
        this.handleClickNuevoCierre = this.handleClickNuevoCierre.bind(this);
        this.reiniciarParaApertura = this.reiniciarParaApertura.bind(this);
        this.confirmaSupervisor = this.confirmaSupervisor.bind(this);
        this.confirmaSupervisorMov = this.confirmaSupervisorMov.bind(this);
        this.obtenerCajas = this.obtenerCajas.bind(this);
        this.ToDay = this.ToDay.bind(this);
        this.confirmacionSupervisor = this.confirmacionSupervisor.bind(this)
    }

    componentDidMount = async () => {
        this.setState({loading: true})
        await this.verificarTurno();
        this.setState({loading: false})
    }

    AperturarTurno = async (e) => {  //Otro Componente
        try {
            const res = await fetch(`/api/cajas/aperturar/turno`, {
                method: 'POST',
                body: JSON.stringify({
                    IdCaja: this.state.IdCaja,
                    MontoInicial: this.state.MontoInicial,
                    Observacion: this.state.ObservacionApertura
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            const rpta = await res.json()
            this.setState({
                ArqueoShow: rpta[1][0] !== 1
            })
        } catch (err) {
            console.log(err)
        }
        await this.ActivarMovimientos()
        await this.handleCloseModal()
        window.location.replace('/AperturarTurnosMovcaja/'); //Para actualizar el arqueo
    }

    ActivarMovimientos = () => {
        const show = this.state.show;
        this.setState({
            show: !show,
        })
    }

    verificarTurno = async () => {
        try {
            const response = await fetch(`/api/cajas/verificar/Turno`);
            if (response.ok) {
                const data = await response.json();
                this.setState({
                    dataTur: data,
                    extImg: data.extImg,
                    IdCaja: data.Turno[0][0].IdCaja,
                    MontoInicial: Number(data.Turno[0][0].MontoInicial),
                    IdTurno: data.Turno[0][0].IdTurnoCaja,
                    hasTurno: data.Turno[0][0].length > 0
                })
            }
        } catch (error) {
            this.setState({error: error})
        }
    }

    async getTotalByComprobante(idsTipoPago, estadoVenta, estadoVale) {
        let queryParams =
            `idsTipoPago=${idsTipoPago}&
            idTurnoCaja=${this.state.IdTurno}&
            estadoVenta=${estadoVenta}&
            estadoVale=${estadoVale}            
            `.replace(/\s/g, "");
        let response = await fetch(`/api/turnos/total-ventas?${queryParams}`);
        let resJson = await response.json();
        return Number(resJson.total);
    }

    handleChangeTipoMovimiento = (e) => {
        this.setState({
            TipoMovimiento: e.target.value
        })
    }

    confirmaSupervisorMov = async (e) => {
        e.preventDefault()
        try {
            fetch('/api/cajas/user/validar', {
                method: 'POST',
                body: JSON.stringify({
                    Usuario: this.state.SupervisorMov,
                    Password: this.state.PasswordMov
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
                .then(res => res.json())
                .then(data => {
                    this.setState({
                        IdSupervisorMov: data.IdUsuario,
                        ConfirmacionMov: data.respuesta
                    })
                })
                .catch(err => console.log(err))
        } catch (err) {
            console.log(err)
        }
    }


    confirmaSupervisor = async (e) => {
        e.preventDefault()
        try {
            fetch('/api/cajas/user/validar', {
                method: 'POST',
                body: JSON.stringify({
                    Usuario: this.state.SupervisorTurno,
                    Password: this.state.Password
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
                .then(res => res.json())
                .then(data => {
                    this.setState({
                        IdSupervisorTurno: data.IdUsuario,
                        Confirmacion: data.respuesta
                    })
                })
                .catch(err => console.log(err))
        } catch (err) {
            console.log(err)
        }
    }

    obtenerCajas = async () => {
        try {
            const response = await fetch(`/api/cajas/cajas/SinTurnos`);
            const data = await response.json();
            if (data.Cajas.length !== 0) {
                this.setState({
                    // loading: false,
                    dataC: data,
                    IdCaja: data.Cajas[0].IdCaja,
                    GuardarEnAperturarCaja: false
                })
            } else {
                return Notify("Registre una caja", "warning", 1500);
            }
        } catch (error) {
            this.setState({loading: false, error: error})
        }
    }

    LimpiarPantalla = () => {
        this.setState({
            IdSupervisorMov: null,
            TipoMovimiento: 'Entrada',
            Monto: 0,
            MontoFinalEfectivoSistemaTemp: this.state.MontoFinalEfectivoSistema,
            Observacion: "",
            SupervisorMov: '',
            PasswordMov: '',
            ConfirmacionMov: false
        });
    }

    reiniciarParaApertura = () => {
        window.location.reload();
    }

    CalcularArqueo = (e) => {
        e.preventDefault();
        this.setState({
            MontoFinalEfectivoFisico: ((parseInt(this.state.billetes200) * 200) +
                (parseInt(this.state.billetes100) * 100) +
                (parseInt(this.state.billetes50) * 50) +
                (parseInt(this.state.billetes20) * 20) +
                (parseInt(this.state.billetes10) * 10) +
                (parseInt(this.state.monedas5) * 5) +
                (parseInt(this.state.monedas2) * 2) +
                (parseInt(this.state.monedas1)) +
                (parseFloat(this.state.monedas05 * 0.5)) +
                (parseFloat(this.state.monedas02 * 0.2)) +
                (parseFloat(this.state.monedas01 * 0.1)))
        })
        Notify("Se ha calculado el arqueo", "success", 1500);
    }

    handleOpenModal = () => {
        this.setState({
            modalIsOpen: true
        })
    }

    handleCloseModal = () => {
        this.setState({
            modalIsOpen: false,
            Confirmacion: false
        })

    }

    handleClickNuevo = async () => {
        try {
            const response = await fetch(`/api/cajas/user/validar`);
            const data = await response.json();
            console.log(data)
            this.setState({
                modalIsOpen: true
            })
            this.obtenerCajas()
        } catch (error) {
            this.setState({loading: false, error: error})
            return Notify("No tienes permiso para aperturar caja. Revisar la configuración de tu rol", "warning", 2500)
        }

    }

    handleOpenModalCierre = (e) => {
        this.setState({
            modalIsOpenCierre: true
        })

    }


    handleClickNuevoCierre = (e) => {
        this.setState({
            modalIsOpenCierre: true
        })
        this.getMontoFinalSistema();
    }

    montoAperturaVacio = (e) => {
        if (this.state.MontoInicial === '') {
            this.setState({
                MontoInicial: 0
            })
        }
    }

    handleChangeArqueo = (e) => {
        const {name, value} = e.target
        this.setState({
            [name]: value
        })
        //console.log(e.target.name, " - ", e.target.value)
    }

    ToDay = () => {
        let today = new Date();
        let hoy = ''
        //Día
        if ((today.getDate()) < 10) {
            hoy = hoy.concat('0', (today.getDate()))
        } else {
            hoy = hoy.concat(today.getDate())
        }
        //Mes
        if ((today.getMonth() + 1) < 10) {
            hoy = hoy.concat('/0', (today.getMonth() + 1))
        } else {
            hoy = hoy.concat('/', (today.getMonth() + 1))
        }

        hoy = hoy.concat('/', today.getFullYear(), ' ')

        //Hora
        if ((today.getHours()) < 10) {
            hoy = hoy.concat('0', (today.getHours()))
        } else {
            hoy = hoy.concat(today.getHours())
        }
        //Minuto
        if ((today.getMinutes()) < 10) {
            hoy = hoy.concat(':0', (today.getMinutes()))
        } else {
            hoy = hoy.concat(':', (today.getMinutes()))
        }
        //console.log(hoy)
        return hoy;
    }


    confirmacionSupervisor = () => {
        return (<React.Fragment>
            <div className="almacenForm">
                <div className="almacenDiv">
                    <div className="input__Almacen">
                        <b className="ml-1">Sup.</b>
                        <input type="text" className="input__linea col-4" name="SupervisorMov"
                               value={this.state.SupervisorMov} placeholder="Usuario"
                               onChange={this.handleChange}/>
                        <b className="ml-1">Contra.</b>
                        <input type="password" className="input__linea col-4 " name="PasswordMov"
                               value={this.state.PasswordMov} placeholder="Contraseña"
                               onChange={this.handleChange}/>
                        <BotonCheck
                            onClick={this.confirmaSupervisorMov}
                        />
                    </div>
                </div>
            </div>
        </React.Fragment>)

    }

    handleCloseModalConfirmarSupervisor = () => {
        this.setState({
            modalIsOpenConfirmarSupervisor: false,
        })
    }

    getBotonTipoComprobante = (tipoMovimiento, NombreDocSunat) => {
        if (tipoMovimiento == "Entrada") {
            return (
                <React.Fragment>
                    <button
                        type="button"
                        className={
                            this.state.TipoMovimiento === tipoMovimiento
                                ? "preventa__tipo--comprobante--item--active"
                                : "preventa__tipo--comprobante--item"
                        }
                        name="TipoMovimiento"
                        onClick={this.handleChangeTipoMovimiento}
                        value="Entrada"
                    >
                        {NombreDocSunat}
                    </button>
                </React.Fragment>
            )
        } else {
            return (
                <React.Fragment>
                    <button
                        type="button"
                        className={
                            this.state.TipoMovimiento === tipoMovimiento
                                ? "preventa__tipo--comprobante--item--active"
                                : "preventa__tipo--comprobante--item"
                        }
                        name="TipoMovimiento"
                        onClick={this.handleChangeTipoMovimiento}
                        value="Salida"
                    >
                        {NombreDocSunat}
                    </button>
                </React.Fragment>
            )
        }
    }

    render() {
        if (this.state.hasTurno)
            return (
                <React.Fragment>
                    <div className="preventa__container">
                        <div className="preventaaaa">
                            <div className="encabezado">
                                <div className="preventa__tipo--comprobante">
                                    {this.getBotonTipoComprobante("Entrada", "Entrada")}
                                    {this.getBotonTipoComprobante("Salida", "Salida")}
                                    <BotonCerrarCajaLetras
                                        className="ml-2 mt-1" onClick={this.handleClickNuevoCierre}
                                        title="Cerrar Caja"/>
                                </div>
                                <div className="preventa__tipo--comprobante">
                                    <MovimientosCaja extImg={this.state.extImg} idCaja={this.state.IdCaja}
                                                     idTurno={this.state.IdTurno}  />
                                </div>
                            </div>
                        </div>
                    </div>
                </React.Fragment>
            )
        return (
            <div>
                <div className="preventa__container">
                    <div className="preventaaaa">
                        <BotonLetrasVerdeOscuro className="mt-2"
                                                onClick={this.handleClickNuevo}>Aperturar</BotonLetrasVerdeOscuro>
                    </div>
                </div>
                <Modal
                    isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} title="APERTURAR CAJA"
                >

                    <TurnoApertura
                        state={this.state}
                        handleChange={this.handleChange}
                        AperturarTurno={this.AperturarTurno}
                        obtenerUsuarios={this.obtenerUsuarios}
                        confirmaSupervisor={this.confirmaSupervisor}
                        montoAperturaVacio={this.montoAperturaVacio}
                    />
                </Modal>
            </div>
        )
    }
}





export default AperturarTurnosMovcaja;
