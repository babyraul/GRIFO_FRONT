import React from "react";
import TableToExcel from "@linways/table-to-excel";
import FiltroReportDocSunat from "../ReporteDocSunat/FiltroReportDocSunat";
import {notificarError} from "../Almacenes/AlmacenNotify";
import moment from "moment";
import {convertObjToQueryParams} from "../../helpers/utils";

export default class ReporteVentasCont extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isLoading: false,
            dataReport: {},
        }
        this.onFilterPressedHandler = this.onFilterPressedHandler.bind(this);
    }


    async onFilterPressedHandler(params) {

        if (params.idEmpresa) {
            const ventas = await this.fetchVentas(params);

            await this.setState({
                dataReport: {
                    empresa: params._empresa,
                    periodo: moment(params.fechaInicio).format('MMM-YYY'),
                    ventas: ventas ? ventas : []
                }
            })

            if (ventas) {
                const tablaVentas = document.getElementById('tabla-ventas')

                TableToExcel.convert(tablaVentas, {
                    name: `reporte_ventas_${params.fechaInicio || ""}_${params.fechaFin || ""}.xlsx`, sheet: {
                        name: "REPORTE_VENTAS"
                    }
                })
            }

        } else
            notificarError("Debe seleccionar una empresa")

    }


    async fetchVentas(params) {
        let res = await fetch(`/api/contable/reporte-ventas?${convertObjToQueryParams(params)}`)
        if (res.ok)
            return await res.json()
        notificarError("No se pudo obtener los datos")
        return null;
    }

    render() {

        return (
            <div className="container mt-3">

                <div className="alert alert-warning">
                    La duración de descarga del reporte es directamente proporcional a la cantidad de días y registros
                    comprendidos entre la fecha de inicio y fin.
                </div>

                <FiltroReportDocSunat customQueryParams={{isForContador: "1"}} isLoading={this.state.isLoading}
                                      onFilterPressed={this.onFilterPressedHandler}/>

                <table id="tabla-ventas" hidden={true}
                       data-cols-width="14,14,14,15,15,15,16,16,16,20,20,20,20,20,20,20,20,20,15,15,15,20">
                    <tr>
                        <td data-f-bold={true}>FORMATO 14.1: REGISTRO DE VENTA E INGRESOS</td>
                    </tr>
                    <tr></tr>
                    <tr>
                        <td data-f-bold={true}>PERIODO:</td>
                        <td>periodo xd</td>
                    </tr>
                    <tr>
                        <td data-f-bold={true}>RUC:</td>
                        <td>ruc xd</td>
                    </tr>
                    <tr>
                        <td data-f-bold={true}>APELLIDOS Y NOMBRES, DENOMINACIÓN O RAZÓN SOCIAL:</td>
                        <td>lmao</td>
                    </tr>
                    <tr></tr>
                    <tr data-height="114">
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3} data-a-wrap={true}>
                            NÚMERO CORRELATIVO DEL REGISTRO O CÓDIGO ÚNICO DE LA OPERACIÓN
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3} data-a-wrap={true}>
                            FECHA DE EMISIÓN DEL COMPROBANTE DE PAGO O DOCUMENTO
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3} data-a-wrap={true}>
                            FECHA DE VENCIMIENTO O FECHA DE PAGO
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} colSpan={3}>
                            COMPROBANTE DE PAGO O DOCUMENTO
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} colSpan={3}>
                            INFORMACIÓN DEL CLIENTE
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3} data-a-wrap={true}>
                            VALOR FACTURADO DE LA EXPORTACIÓN
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3} data-a-wrap={true}>
                            BASE IMPONIBLE DE LA OPERACIÓN GRAVADA
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} colSpan={2} data-a-wrap={true}>
                            IMPORTE TOTAL DE LA OPERACIÓN EXONERADA O INAFECTA
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3}>
                            ISC
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3}>
                            IGV Y/O IPM
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3} data-a-wrap={true}>
                            OTROS TRIBUTOS Y CARGOS QUE NO FORMAN PARTE DE LA BASE IMPONIBLE
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3} data-a-wrap={true}>
                            IMPORTE TOTAL DEL COMPROBANTE DE PAGO
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={3}>
                            TIPO DE CAMBIO
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} colSpan={4} data-a-wrap={true}>
                            REFERENCIA DEL COMPROBANTE DE PAGO O DOCUMENTO ORIGINAL QUE SE MODIFICA
                        </td>
                    </tr>
                    <tr data-height="35">
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={2} data-a-wrap={true}>
                            TIPO (TABLA 10)
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={2} data-a-wrap={true}>
                            N° SERIE O N° DE SERIE DE LA MAQUINA REGISTRADORA
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={2}>
                            NÚMERO
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} colSpan={2}>
                            DOCUMENTO DE IDENTIDAD
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={2} data-a-wrap={true}>
                            APELLIDOS Y NOMBRES, DENOMINACIÓN O RAZÓN SOCIAL
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={2}>
                            EXONERADA
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true} rowSpan={2}>
                            INAFECTA
                        </td>
                        <td data-f-bold={true} rowSpan={2} data-a-h="center" data-a-v="middle">
                            FECHA
                        </td>
                        <td data-f-bold={true} rowSpan={2} data-a-h="center" data-a-v="middle" data-a-wrap={true}>
                            TIPO (TABLA(10))
                        </td>
                        <td data-f-bold={true} rowSpan={2} data-a-h="center" data-a-v="middle">
                            SERIE
                        </td>
                        <td data-f-bold={true} rowSpan={2} data-a-h="center" data-a-v="middle" data-a-wrap={true}>
                            N° DEL COMPROBANTE DE PAGO O DOCUMENTO
                        </td>
                    </tr>
                    <tr data-height="35">
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true}>
                            TIPO (TABLA 2)
                        </td>
                        <td data-a-h="center" data-a-v="middle" data-f-bold={true}>
                            NÚMERO
                        </td>
                    </tr>

                    <tr>
                        <td>
                            hola
                        </td>
                        <td>
                            mundo
                        </td>
                    </tr>

                </table>
            </div>
        )
    }
}
