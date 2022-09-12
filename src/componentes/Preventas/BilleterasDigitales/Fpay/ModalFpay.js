import React from 'react';
import FpayLogo from "../../../../pages/RegistroVentas/images/fpy.jpeg"
import "./ModalFpay.css"

const MONTO_MANUAL = "MONTO MANUAL"
const MONTO_UNICO = "MONTO UNICO"
const SEGUNDOS = 30

export class ModalFpay extends React.Component {
    constructor(props) {
        super(props);
        const {pagoUnico} = this.props;
        this.state = {
            monto: pagoUnico,
            informaciónPago: "",
            status: "aceptado",
            montoManual: true,
            textoBotonMonto: MONTO_MANUAL,
            timer: SEGUNDOS
        }
        this.changeValue = this.changeValue.bind(this);
        this.toggleMontoManual = this.toggleMontoManual.bind(this);
    }

    changeValue(e) {
        console.log({value: e.target.value})
        this.setState({
            monto: e.target.value
        });
        console.log({value: e.target.value})
    }

    toggleMontoManual() {
        this.setState({montoManual: !this.state.montoManual}, () => {
            if (this.state.montoManual) {
                console.log("ahora sera manual")
                this.setState({monto: this.props.pagoUnico})
                this.setState({textoBotonMonto: MONTO_MANUAL})
            } else {
                console.log("ahora sera unico")
                this.setState({textoBotonMonto: MONTO_UNICO})
            }
            console.log({montoManual: !this.state.montoManual})
        })
    }

    activarPago() {
        const self = this
        for (let i = 0; i < SEGUNDOS; i++) {
            setInterval(function (){
                const time = parseInt((SEGUNDOS - i) % 60, 10)
                self.enviaConteo(time)
            }, 1000)
        }
    }

    enviaConteo(tiempo){
        this.setState({timer: tiempo})
    }

    render() {

        return (
            <>
                <div className="container-formulario-fpay-modal">
                    <div className="row h-25">
                        <div className="d-flex align-items-center col-8">
                            <div
                                className="d-flex justify-content-center align-items-center align-content-center w-100">
                                <label className="monto-label font-weight-bold mb-0">MONTO A PAGAR S/:</label>
                                <input id="monto-value"
                                       className="w-50 form-control border-bottom border-dark border-top-0 border-left-0 border-right-0"
                                       type="number"
                                       value={this.state.monto} onChange={this.changeValue}
                                       disabled={this.state.montoManual}/>
                            </div>
                        </div>
                        <div className="metodo-pago h-100 col-4" key={"Fpay-logo"}>
                            <div className="fondo-fpay">
                                <img className="logo-metodo-pago" src={FpayLogo}
                                     alt={"fpay-logo-img"} title={"Fpay"}/>
                            </div>
                        </div>
                    </div>
                    <div className="row h-50 ">
                        <div className="col-8 h-100">
                            <div className="rounded w-100 h-100">
                                <div
                                    className="panel-status d-flex flex-column justify-content-center align-content-center align-items-center h-75">
                                    <h3 className="panel-status-title">monto pagado</h3>
                                    <h2 className="panel-status-state">{this.state.status}</h2>
                                </div>
                            </div>
                        </div>
                        <div className="col-4 h-100">
                            <div className="d-flex flex-column-reverse justify-content-end   h-75">
                                <button className="billetera-button my-1 h-25" onClick={this.activarPago}>ACTIVAR
                                </button>
                                <button className="billetera-button my-1 h-25"
                                        onClick={this.toggleMontoManual}>{this.state.textoBotonMonto}</button>
                            </div>
                        </div>
                    </div>
                    <div className="row h-25">
                        <div className="d-flex justify-content-around h-100 w-100 col-8">
                            <div className="d-flex align-content-start align-items-start w-100">
                                <label className="title-end-time">TIEMPO FIN: </label>
                                <label className="title-time">{this.state.timer}</label>

                            </div>
                        </div>
                        <div className="d-flex justify-content-end flex-column h-100 w-100 col-4">
                            <button className="billetera-procesa-button">AGREGAR PAGO</button>
                        </div>
                    </div>
                </div>
            </>
        )
    }
}