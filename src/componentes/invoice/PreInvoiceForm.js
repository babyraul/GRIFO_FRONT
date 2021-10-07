import React from "react";
import PreInvoiceSubForm from "./PreInvoiceSubForm";
import {calcularTotales, decimalAdjust} from "../../Global";
import {defaultGetHeaders, defaultPostHeaders, pfetch} from "../../helpers/wrappers";
import {notificarError} from "../Almacenes/AlmacenNotify";

export default class PreInvoiceForm extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            payload: {},
            totales: {},
        }
        this.onChangeSubForm = this.onChangeSubForm.bind(this)
        this.onAddPreInvoice = this.onAddPreInvoice.bind(this)
    }

    onChangeSubForm(data) {
        const totales = calcularTotales(data.detalles)

        this.setState((state, props) => {
            return {
                payload: {
                    ...state.payload,
                    ...data,
                    _totales: {...totales}
                },
                totales: {
                    Gravado: totales.gravados,
                    Inafecto: decimalAdjust('floor', totales.inafectos, -2),
                    Exonerado: decimalAdjust('floor', totales.exonerados, -2),
                    IGVPreventa: totales.gravados * 0.18,
                    Gratuitas: decimalAdjust('floor', totales.gratuitos, -2),
                    totalMonto: totales.totalRedondeado,
                    ICBPERPreventa: decimalAdjust('floor', totales.icbper, -2),
                    redondeo: totales.redondeo,
                },
            }
        })
    }

    onAddPreInvoice() {
        console.log(this.state.payload)
        
        const tmpPayload = {
            ...this.state.payload,
            IdTipoDocumentoSunat: this.state.payload._docType.key,
            IdCliente: this.state.payload._client.IdCliente,
            Total: this.state.payload._totales.totalRedondeado
        }

        Object.keys(tmpPayload).forEach(k => {
            if (k.startsWith("_"))
                delete tmpPayload[k]
        })

        tmpPayload.detalles = tmpPayload.detalles.map(d => {
            delete d.oldCants
            delete d.oldPrecios
            delete d.precios
            delete d.stocks
            delete d.Tributos
            return d
        })

        pfetch({
            fetch: {
                url: "/api/pre-invoice/commit/v2",
                headers: defaultPostHeaders(),
                method: "POST",
                body: JSON.stringify(tmpPayload)
            },
            before: () => this.setState({isLoading: true}),
            then: (d) => console.log(d),
            catch: () => notificarError("No se pudo agregar la venta"),
            finally: () => this.setState({isLoading: false})
        })
    }

    render() {
        const {conf} = this.props;
        const {totales} = this.state;

        return (
            <>
                <div className="preventa">
                    <PreInvoiceSubForm onChange={this.onChangeSubForm} conf={conf}/>

                </div>

                <div className="totals__container">
                    <div className="totals__container--item">
                        {parseFloat(totales.Gravado) > 0 ?
                            <p>
                                Gravado{" "}
                                <strong>
                                    {Number(totales.Gravado).toFixed(2)}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(totales.Inafecto) > 0 ?
                            <p>
                                Inafecto{" "}
                                <strong>
                                    {totales.Inafecto}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(totales.Exonerado) > 0 ?
                            <p>
                                Exonerado{" "}
                                <strong>
                                    {totales.Exonerado}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(totales.Gratuitas) > 0 ?
                            <p>
                                Gratuitas{" "}
                                <strong>
                                    {totales.Gratuitas}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(totales.ICBPERPreventa) > 0 ?
                            <p>
                                ICBPER{" "}
                                <strong>
                                    {totales.ICBPERPreventa}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(totales.IGVPreventa) > 0 ?
                            <p>
                                IGV{" "}
                                <strong>
                                    {Number(totales.IGVPreventa).toFixed(2)}
                                </strong>
                            </p>
                            : null
                        }
                        {parseFloat(totales.redondeo) > 0 ?
                            <p>
                                Redondeo <strong>
                                {decimalAdjust('floor', totales.redondeo, -2)}
                            </strong>
                            </p>
                            : null
                        }
                    </div>
                    <div className="totals__container--item-total">
                            <span>{totales.totalMonto}
                            </span>
                    </div>
                    <div className="totals__container--item">

                        <button
                            onClick={this.onAddPreInvoice}
                            className="generar__boton btn btn-success"
                        >
                            Generar
                        </button>

                    </div>
                </div>
            </>
        );
    }

}
