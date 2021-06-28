import React from 'react';
import Modal from "../../componentes/Modal.js";
import Notify from '../Notify';
import {
    BotonCerrarCajaLetras,
    BotonCheck,
    BotonLetrasVerdeOscuro
} from "../Plantillas/Botones";
import MovimientosCaja from "../Caja/MovimientosCaja";
import TurnoApertura from "../Caja/TurnoApertura";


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
        this.handleOpenModal = this.handleOpenModal.bind(this);
        this.handleCloseModal = this.handleCloseModal.bind(this);
        this.handleClickNuevo = this.handleClickNuevo.bind(this);
        this.handleOpenModalCierre = this.handleOpenModalCierre.bind(this);
        this.reiniciarParaApertura = this.reiniciarParaApertura.bind(this);
        this.confirmaSupervisor = this.confirmaSupervisor.bind(this);
        this.confirmaSupervisorMov = this.confirmaSupervisorMov.bind(this);
        this.ToDay = this.ToDay.bind(this);
    }

    componentDidMount = async () => {
        this.setState({loading: true})
        await this.verificarTurno();
        this.setState({loading: false})
    }


    ActivarMovimientos = () => {
        const show = this.state.show;
        this.setState({
            show: !show,
        })
    }

    async verificarTurno() {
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
                    hasTurno: data.Turno[0].length > 0,
                })
            }
        } catch (error) {
            this.setState({error: error})
        }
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

    handleChangeArqueo = (e) => {
        const {name, value} = e.target
        this.setState({
            [name]: value
        })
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

        console.log("hoy ", hoy)
        return hoy;
    }


    render() {
        if (this.state.hasTurno)
            return <MovimientosCaja montoInicial={this.state.MontoInicial} extImg={this.state.extImg}
                                    idTurno={this.state.IdTurno}
                                    idCaja={this.state.IdCaja} />
        return (
            <div>
                <div className="preventa__container">
                    <div className="preventaaaa">
                        <BotonLetrasVerdeOscuro className="mt-2"
                                                onClick={this.handleClickNuevo}>Aperturar</BotonLetrasVerdeOscuro>
                    </div>
                </div>
                <Modal
                    isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} title="APERTURAR CAJA">
                    <TurnoApertura/>
                </Modal>
            </div>
        )
    }
}


export default AperturarTurnosMovcaja;
