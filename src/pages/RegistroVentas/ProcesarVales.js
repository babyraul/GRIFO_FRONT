import React, {Component} from "react";
import {PRECIO_VALE, VALE} from "../../Global";
import ReactExport from "react-data-export";
import _ from "lodash";
import {defaultGetHeaders, pfetch} from "../../helpers/wrappers";
import {notificarError, notificarMsg} from "../../componentes/Almacenes/AlmacenNotify";
import PreInvoiceForm from "../../componentes/invoice/PreInvoiceForm";
import {getPayloadFromPreVenta} from "../../helpers/utils";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class ProcesarVales extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: false,
            conf: null,
        }
    }

    componentDidMount() {
        this.fetchConfiguration()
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

    async fetchDataReporteExcel() {
        let res = await fetch(`/api/gestionPreProcesarVales/productos-procesar/${this.state.IdAlmacen}/${PRECIO_VALE}`)
        let data = await res.json()
        this.setState({datosProdsExcel: this.getDataConfForReportExcel(data.respuesta)})
    }

    getDataConfForReportExcel(dataSet) {
        return [
            {
                columns: [
                    {
                        title: "Nombre",
                        width: {wpx: 400}
                    },
                    {
                        title: "Stock",
                        width: {wpx: 90}
                    },
                ],

                data: dataSet.map(row => {
                    return [
                        {
                            value: row.Nombre,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.Stock,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        }
                    ];
                })
            }
        ];
    }

    render() {
        if (this.state.isLoading || _.isNull(this.state.conf))
            return <div className="d-flex justify-content-center">
                <div className="spinner-border" role="status">
                </div>
            </div>
        return (
            <div className="preventa__container">
                <PreInvoiceForm
                    hideDocKeys={[VALE]}
                    showDefaultColor={true}
                    stockKey={"stock"}
                    prodsUrl={"/api/vales/productosVale?search=$"}
                    endpointInvoice={"/api/vales/process-vale-v2"}
                    accessCode={null}
                    preventaId={null}
                    defaultBgInProductDetail={true}
                    showSwitchStock={false}
                    getNormalizedPayload={payload => {
                        const newPayload = getPayloadFromPreVenta(payload);
                        newPayload['totales'] = payload._totales
                        return newPayload
                    }}
                    conf={this.state.conf} onSuccessAdd={(v) => {
                    console.log(v)
                    notificarMsg("Se ha realizado con éxito")
                    // this.props.history.push(`/pagos/${v.IdPreventa}`)
                }}/>
            </div>
        )
    }
}

export default ProcesarVales;
