import React from "react";
import {defaultGetHeaders, pfetch} from "../../helpers/wrappers";
import {notificarError, notificarMsg} from "../Almacenes/AlmacenNotify";
import PreInvoiceForm from "./PreInvoiceForm";
import _ from "lodash";
import {safe} from "../../helpers/utils";
import Modal from "../Modal";

export default class PreInvoiceScreen extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: false,
            conf: null,
            preventaId: null,
            endpointInvoice: "",
            accessCode: "",
            aperturarCaja: false,
            puedeVender: false,
            modalApertura: false
        }
        this.initialRoute = props.history.location
        this.getAperturarCaja = this.getAperturarCaja.bind(this)
        this.getTurno = this.getTurno.bind(this)
    }

    async componentDidMount() {
        const location = await safe(() => this.props.history.location.pathname, "")
        const accessCode = await safe(() => this.props.location.search.replace("?code=", ""), "")
        this.setState({
            preventaId: !_.isNaN(Number(this.props.match.params.id)) ? this.props.match.params.id : null,
            endpointInvoice: location.includes("/pre-invoice/edit/") ? "" : "/api/pre-invoice/add/v2",
            accessCode: accessCode
        })
        await this.getAperturarCaja();
        this.fetchConfiguration();
    }

    async getAperturarCaja() {
        let permiso = null
        try {
            const response = await fetch(`/api/cajas/user/validar`);
            const data = await response.json();
            permiso = data.ValidarUser == true ? true : false
        } catch (e) {
            permiso = false
        }
        this.setState({aperturarCaja: permiso})
        if (!permiso) {
            this.setState({puedeVender: true})
            return
        }
        const turnoInfo = await this.getTurno()
        const turno = turnoInfo.Turno[0][0]
        const fechaInicio = new Date(turno.FechaInicio).toISOString().slice(0, 10)
        const now = new Date().toISOString().slice(0, 10);
        this.setState({modalApertura: fechaInicio == now ? false : true})
        this.setState({puedeVender: fechaInicio == now ? true : false})
    }

    async getTurno() {
        const response = await fetch(`/api/cajas/verificar/Turno`);
        return await response.json();

    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        if (this.props.location !== this.initialRoute) {
            window.location.reload()
        }
    }

    fetchConfiguration() {
        pfetch({
            fetch: {
                url: "/api/pre-invoice/config",
                method: "GET",
                headers: defaultGetHeaders(),
            },
            before: () => this.setState({isLoading: true}),
            then: (data) => this.setState({conf: data}),
            finally: () => this.setState({isLoading: false}),
            error: () => notificarError("Ha ocurrido un error al momento de extraer la configuración")
        })
    }

    render() {
        if (this.state.isLoading || _.isNull(this.state.conf))
            return <div className="d-flex justify-content-center">
                <div className="spinner-border" role="status">
                </div>
            </div>

        return (
            <div className="preventa__container">
                <PreInvoiceForm endpointInvoice={this.state.endpointInvoice}
                                accessCode={this.state.accessCode}
                                preventaId={this.state.preventaId}
                                puedeVender={this.state.puedeVender}
                                showSwitchStock={true}
                                conf={this.state.conf} onSuccessAdd={(v) => {
                    notificarMsg("Se ha realizado con éxito")
                    this.props.history.push(`/pagos/${v.IdPreventa}`)
                }}/>

                <Modal
                    isOpen={this.state.modalApertura}
                    onClose={() => this.setState({modalApertura: false})}
                    title={"Aviso de apertura de caja"}
                    handleKeyUp={this.onKeyUpModalCuotasCredito}
                >
                    <div className={this.state.modalApertura ? "container" : null}
                         style={this.state.modalApertura ? {width: "600px"} : null}>

                        <div className="alert alert-warning mt-3" role="alert">
                            <h4 className="alert-heading">Aviso!</h4>
                            {/*<p>El turno de la caja actual es diferente a la fecha actual, se*/}
                            {/*    debe <strong>cerrar</strong> y <strong>aperturar</strong> nuevamente la caja.</p>*/}

                            {/*<p>*/}
                            {/*    Queremos informarle que hemos detectado que la tarea de cierre de caja no ha sido*/}
                            {/*    completada. Le recordamos que es importante cumplir con esta responsabilidad para*/}
                            {/*    garantizar la precisión de nuestras operaciones y el correcto funcionamiento de nuestro*/}
                            {/*    sistema contable. Por favor, revise su registro de ventas y asegúrese de completar la*/}
                            {/*    tarea de cierre de*/}
                            {/*    caja lo antes posible.*/}
                            {/*</p>*/}
                            {/*<hr/>*/}
                            {/*<p>*/}
                            {/*    Si tiene alguna pregunta o necesita ayuda para completar esta tarea, no dude en ponerse*/}
                            {/*    en contacto con nuestro equipo.*/}
                            {/*    Agradecemos su cooperación y compromiso en este asunto.*/}
                            {/*</p>*/}
                            <p>
                                Queremos informarle que hemos detectado que la tarea de cierre de caja no ha sido completada.
                            </p>
                        </div>

                        <div className="d-flex justify-content-center my-2">
                            <button
                                className="btn btn-generar"
                                onClick={() => {
                                    notificarMsg("Es necesario cerrar y abrir nuevamente. el turno de la caja y las fechas no coinciden, para garantizar una gestión financiera adecuada. Esto implica hacer un recuento de todo el efectivo, cheques y otros medios de pago, registrar los montos en un informe de cierre de caja y abrir un nuevo turno de caja con la fecha actual. Es recomendable hacerlo con regularidad para mantener una contabilidad precisa.", "warning")
                                    this.props.history.push(`/AperturarTurnosMovcaja`)
                                }}
                            >Ir a caja
                            </button>
                        </div>
                    </div>
                </Modal>
            </div>
        );
    }
}
