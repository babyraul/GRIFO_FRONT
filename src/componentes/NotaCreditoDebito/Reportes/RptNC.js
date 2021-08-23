import React from 'react'
import {numberFormat} from '../../../helpers/funcionesGlobales'
// import {} from '../../movimientosCaja/AperturarTurnosMovcaja'
import {
    Page,
    Text,
    View,
    Document,
    StyleSheet,
    Image,
    PDFDownloadLink,
    PDFViewer

} from "@react-pdf/renderer";
import {calcularVenta, setPreciosYDescuento, setValorUnitario} from "../../../helpers/calcularVenta.js";

const Estilos = StyleSheet.create({
    page: {
        fontSize: 10,
        paddingTop: 30,
        paddingBottom: 30,
        paddingLeft: 30,
        paddingRight: 30,
    },
    header: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 5,
        borderColor: "#bfbfbf",
        borderWidth: 1,
        height: "10%"

    },
    emp_logo: {
        display: "flex",
        flexDirection: "column",
        borderColor: "#bfbfbf",
        borderWidth: 0,
        width: "20%",
        padding: 5,
        // alignItems:"center"
    },
    emp_info: {
        display: "flex",
        width: "79%",
        padding: 10,
        flexDirection: "col",
        borderColor: "#bfbfbf",
        borderWidth: 1,
        textAlign: "center",
    },
    emp_info_title: {
        fontSize: "14",
        fontWeight: "800",
        borderWidth: 0,
        margin: 5
    },
    emp_info_detalle: {
        fontSize: "7",
        margin: 1
        // fontWeight:"800",
    },
    body: {
        padding: 5,
        borderColor: "#bfbfbf",
        borderWidth: 0,
        marginTop: 5,
        height: "70%"
    },
    body_prov: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        borderColor: "#bfbfbf",
        // width:"100%"
    },
    body_prov_info: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 3,
        width: "80%",
        borderWidth: 1,
        borderColor: "#bfbfbf",
    },
    body_prov_info_c1: {
        display: "flex",
        flexDirection: "column",
        width: "30%",
    },
    body_prov_info_c2: {
        display: "flex",
        flexDirection: "column",
        width: "70%",
    },
    body_prov_info_c3: {
        display: "flex",
        flexDirection: "column",
        width: "100%",
    },
    body_prov_oc: {
        display: "flex",
        flexDirection: "column",
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center",
        padding: 3,
        width: "20%",
        borderWidth: 1,
        borderColor: "#bfbfbf",
    },
    cell_etiqueta: {
        fontSize: 9,
        marginBottom: 2,
        fontWeight: "900",
        color: "#a8a9ad",
    },
    cell: {
        marginBottom: 2,
        color: "#58595d",
        fontSize: 9
    },

    body_oc: {
        // display: "flex",
        // flexDirection: "row",
        justifyContent: "space-between",
        borderColor: "#bfbfbf",
        // width:"100%"
    },
    body_oc_info: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 3,
        width: "100%",
        borderWidth: 1,
        borderColor: "#bfbfbf",
        marginTop: 5
    },
    body_oc_info_c1: {
        width: "25%",
    },
    body_oc_info_c2: {
        width: "75%",
    },
    body_oc_info_c3: {
        width: "100%",
    },

    body_detalle: {
        justifyContent: "space-between",
        borderColor: "#bfbfbf",
        borderWidth: 0,
        marginTop: 5
    },


    table: {
        display: "table",
        width: "auto",
        borderStyle: "solid",
        borderColor: '#bfbfbf',
        borderWidth: 1,
        borderRightWidth: 0,
        borderBottomWidth: 0,

    },
    tableRow: {
        margin: "auto",
        flexDirection: "row"
    },
    tableColHeader: {
        borderStyle: "solid",
        borderColor: '#bfbfbf',
        borderWidth: 1,
        borderLeftWidth: 0,
        borderTopWidth: 0,
        backgroundColor: "#f0f0f0"
    },
    tableCol: {
        borderStyle: "solid",
        borderColor: '#bfbfbf',
        borderWidth: 1,
        borderLeftWidth: 0,
        borderTopWidth: 0
    },
    tableCellHeader: {
        margin: "auto",
        margin: 5,
        color: "#58595d",
        // fontSize: 12,
        fontWeight: 500,
    },
    tableCell: {
        margin: "auto",
        margin: 5,
        color: "#58595d",
        fontSize: 9,
    },


    footer: {
        display: "flex",
        flexDirection: "column",
        padding: 5,
        borderColor: "#bfbfbf",
        borderWidth: 1,
        marginTop: 5,
        height: "20%"

    },

    footer_seccion_1: {
        display: "flex",
        flexDirection: "column",

    },
    footer_seccion_2: {
        display: "flex",
        flexDirection: "row",
        // alignContent:"space-between",
        justifyContent: "space-between",
        // alignItems: "center",
        // border: 1,
        // borderBottom: 1,
        padding: 5
    },
    footer_seccion_2_seccion: {
        textAlign: "center",
        borderColor: "#bfbfbf",
        borderWidth: 1,
        fontSize: 8,
        width: "32%",
        height: 90,
        padding: 3
    },
    pageNumber: {
        position: 'absolute',
        fontSize: 10,
        bottom: 30,
        left: 0,
        right: 0,
        textAlign: 'center',
        color: 'grey',
    },

});


function RptNC(props) {

    const moneda = props.cabnc.SimboloMoneda;
    
    const logoUrl = `${process.env.REACT_APP_FACT_BASE_URL}/datos/${props.cabnc.RucEmpresa}/Img/logo_${props.cabnc.RucEmpresa}.${props.extImg}`;

    return (

        <Document>
            <Page style={Estilos.page}>
                <View style={Estilos.header}>
                    <View style={Estilos.emp_logo}>
                        <Image
                            source={logoUrl}/>
                    </View>
                    <View style={Estilos.emp_info}>
                        <Text
                            style={Estilos.emp_info_title}>{`Nota de Crédito N° ${props.cabnc.SerieCD}-${props.cabnc.NumeroCD}`}</Text>
                        <Text
                            style={Estilos.emp_info_detalle}>{`Principal:  ${props.cabnc.NombreEmpresa} :: ${props.cabnc.DireccionEmpresa}`}</Text>
                        <Text
                            style={Estilos.emp_info_detalle}>{`Sucursal:  ${props.cabnc.NombreSucursal} :: ${props.cabnc.DireccionSucursal}`}</Text>
                    </View>
                </View>
                <View style={Estilos.body}>
                    {/* <View style={{marginTop:5}}><Text>Datos de la Nota de Crédito:</Text></View> */}
                    <View style={Estilos.body_prov}>
                        <View style={Estilos.body_prov_info}>
                            <View style={Estilos.body_prov_info_c1}>
                                <Text style={Estilos.cell_etiqueta}>Fecha de Emisión:</Text>
                                <Text style={Estilos.cell}>{props.cabnc.FechaEmision}</Text>
                                <Text style={Estilos.cell_etiqueta}>Tipo Nota de Crédito:</Text>
                                <Text style={Estilos.cell}>{props.cabnc.DescripcionTipoNCD}</Text>
                            </View>
                            <View style={Estilos.body_prov_info_c2}>
                                <Text style={Estilos.cell_etiqueta}>Motivo o Sustento:</Text>
                                <Text style={Estilos.cell}>{props.cabnc.Descripcion || '-'}</Text>
                            </View>
                        </View>
                        <View style={Estilos.body_prov_oc}>
                            <Text style={[Estilos.cell, {alignContent: 'center', fontSize: 11}]}>{`RUC`}</Text>
                            <Text style={[Estilos.cell, {
                                alignContent: 'center',
                                fontSize: 11
                            }]}>{`${props.cabnc.RucEmpresa}`}</Text>
                            <Text style={[Estilos.cell, {alignContent: 'center'}]}>{`Nota de Crédito:`}</Text>
                            <Text
                                style={[Estilos.cell, {alignContent: 'center'}]}>{`${props.cabnc.SerieCD}-${props.cabnc.NumeroCD}`}</Text>
                        </View>
                    </View>
                    <View style={{marginTop: 5}}><Text>Documento que modifica:</Text></View>
                    <View style={Estilos.body_oc}>
                        <View style={Estilos.body_oc_info}>
                            <View style={Estilos.body_oc_info_c1}>
                                <Text style={Estilos.cell_etiqueta}>Nro Comprobante Electrónico:</Text>
                                <Text style={Estilos.cell}>{`${props.cabnc.SerieCE}-${props.cabnc.NumeroCE}`}</Text>
                                <Text style={Estilos.cell_etiqueta}>Fecha Emisión:</Text>
                                <Text style={Estilos.cell}>{`${props.cabnc.FechaEmisionRV}`}</Text>
                            </View>
                            {/* <View style={Estilos.body_oc_info_c2}>
                                <Text style={Estilos.cell_etiqueta}>Tipo Cambio:</Text>
                                <Text style={Estilos.cell}>3.55</Text>
                            </View>*/}
                            <View style={Estilos.body_oc_info_c2}>
                                <Text style={Estilos.cell_etiqueta}>RUC / DNI:</Text>
                                <Text style={Estilos.cell}>{props.cabnc.RucCliente}</Text>
                                <Text style={Estilos.cell_etiqueta}>Señor(es):</Text>
                                <Text style={Estilos.cell}>{props.cabnc.NombreCliente}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{marginTop: 5}}><Text>Detalle de la Nota de Crédito</Text></View>
                    <View style={Estilos.body_detalle}>
                        <View style={Estilos.table}>
                            <View style={Estilos.tableRow}>
                                <View style={[Estilos.tableColHeader, {width: "6%", textAlign: "center"}]}>
                                    <Text style={Estilos.tableCellHeader}>Item</Text>
                                </View>
                                {/* <View style={[Estilos.tableColHeader,{width:"10%", textAlign:"center"}]}>
                                  <Text style={Estilos.tableCellHeader}>Código</Text>
                                </View> */}
                                <View style={[Estilos.tableColHeader, {width: "10%", textAlign: "center"}]}>
                                    <Text style={Estilos.tableCellHeader}>Cantidad</Text>
                                </View>
                                {/* <View style={[Estilos.tableColHeader,{width:"10%", textAlign:"center"}]}>
                                  <Text style={Estilos.tableCellHeader}>UM</Text>
                                </View> */}
                                <View style={[Estilos.tableColHeader, {width: "62%", textAlign: "left"}]}>
                                    <Text style={Estilos.tableCellHeader}>Descripción</Text>
                                </View>
                                <View style={[Estilos.tableColHeader, {width: "10%", textAlign: "right"}]}>
                                    <Text style={Estilos.tableCellHeader}>{`Precio ${moneda}`}</Text>
                                </View>
                                <View style={[Estilos.tableColHeader, {width: "12%", textAlign: "right"}]}>
                                    <Text style={Estilos.tableCellHeader}>{`Total  ${moneda}`}</Text>
                                </View>
                            </View>
                            {
                                props.detnc.map((item) => {
                                    return (
                                        <View key={item.Correlativo} style={Estilos.tableRow}>
                                            <View style={[Estilos.tableCol, {width: "6%"}]}>
                                                <Text
                                                    style={[Estilos.tableCell, {textAlign: "center"}]}>{item.Correlativo}</Text>
                                            </View>
                                            {/* <View style={[Estilos.tableCol, {width:"10%"}]}>
                                          <Text style={[Estilos.tableCell, {textAlign:"center"}]}>{item.Codigo}</Text>
                                        </View> */}
                                            <View style={[Estilos.tableCol, {width: "10%"}]}>
                                                <Text
                                                    style={[Estilos.tableCell, {textAlign: "center"}]}>{numberFormat(item.Cantidad, 2, 3, ',', '.')}</Text>
                                            </View>
                                            {/* <View style={[Estilos.tableCol, {width:"10%"}]}>
                                          <Text style={[Estilos.tableCell, {textAlign:"center"}]}>{item.NomUnidad}</Text>
                                        </View> */}
                                            <View style={[Estilos.tableCol, {width: "62%"}]}>
                                                <Text
                                                    style={[Estilos.tableCell, {textAlign: "left"}]}>{item.Descripcion}</Text>
                                            </View>
                                            <View style={[Estilos.tableCol, {width: "10%"}]}>
                                                <Text
                                                    style={[Estilos.tableCell, {textAlign: "right"}]}>{numberFormat(item.PrecioConIGV, 2, 3, ',', '.')}</Text>
                                            </View>
                                            <View style={[Estilos.tableCol, {width: "12%"}]}>
                                                <Text
                                                    style={[Estilos.tableCell, {textAlign: "right"}]}>{numberFormat(item.TotalGravada, 2, 3, ',', '.')}</Text>
                                            </View>
                                        </View>
                                    )
                                })}
                            {props.cabnc.Gravadas != 0 &&
                            <View style={Estilos.tableRow}>
                                <View style={[Estilos.tableColHeader, {
                                    width: "88%",
                                    textAlign: "right",
                                    borderBottom: 0
                                }]}>
                                    <Text style={Estilos.tableCellHeader}>{`Gravado ${moneda}`}</Text>
                                </View>
                                <View style={[Estilos.tableColHeader, {width: "12%", textAlign: "right"}]}>
                                    <Text
                                        style={Estilos.tableCellHeader}>{numberFormat(props.cabnc.Gravadas, 2, 3, ',', '.')}</Text>
                                </View>
                            </View>
                            }
                            {props.cabnc.IGV != 0 &&
                            <View style={Estilos.tableRow}>
                                <View style={[Estilos.tableColHeader, {
                                    width: "88%",
                                    textAlign: "right",
                                    borderBottom: 0
                                }]}>
                                    <Text style={Estilos.tableCellHeader}>{`IGV ${moneda}`}</Text>
                                </View>
                                <View style={[Estilos.tableColHeader, {width: "12%", textAlign: "right"}]}>
                                    <Text
                                        style={Estilos.tableCellHeader}>{numberFormat(props.cabnc.IGV, 2, 3, ',', '.')}</Text>
                                </View>
                            </View>
                            }
                            {props.cabnc.Exoneradas != 0 &&
                            <View style={Estilos.tableRow}>
                                <View style={[Estilos.tableColHeader, {
                                    width: "88%",
                                    textAlign: "right",
                                    borderBottom: 0
                                }]}>
                                    <Text style={Estilos.tableCellHeader}>{`Exonerado ${moneda}`}</Text>
                                </View>
                                <View style={[Estilos.tableColHeader, {width: "12%", textAlign: "right"}]}>
                                    <Text
                                        style={Estilos.tableCellHeader}>{numberFormat(props.cabnc.Exoneradas, 2, 3, ',', '.')}</Text>
                                </View>
                            </View>
                            }
                            {props.cabnc.ISC != 0 &&
                            <View style={Estilos.tableRow}>
                                <View style={[Estilos.tableColHeader, {
                                    width: "88%",
                                    textAlign: "right",
                                    borderBottom: 0
                                }]}>
                                    <Text style={Estilos.tableCellHeader}>{`ISC ${moneda}`}</Text>
                                </View>
                                <View style={[Estilos.tableColHeader, {width: "12%", textAlign: "right"}]}>
                                    <Text
                                        style={Estilos.tableCellHeader}>{numberFormat(props.cabnc.ISC, 2, 3, ',', '.')}</Text>
                                </View>
                            </View>
                            }
                            {props.cabnc.ICBPER != 0 &&
                            <View style={Estilos.tableRow}>
                                <View style={[Estilos.tableColHeader, {
                                    width: "88%",
                                    textAlign: "right",
                                    borderBottom: 0
                                }]}>
                                    <Text style={Estilos.tableCellHeader}>{`ICBPER ${moneda}`}</Text>
                                </View>
                                <View style={[Estilos.tableColHeader, {width: "12%", textAlign: "right"}]}>
                                    <Text
                                        style={Estilos.tableCellHeader}>{numberFormat(props.cabnc.ICBPER, 2, 3, ',', '.')}</Text>
                                </View>
                            </View>
                            }
                            {props.cabnc.Total != 0 &&
                            <View style={Estilos.tableRow}>
                                <View style={[Estilos.tableColHeader, {width: "88%", textAlign: "right"}]}>
                                    <Text style={Estilos.tableCellHeader}>{`Total ${moneda}`}</Text>
                                </View>
                                <View style={[Estilos.tableColHeader, {width: "12%", textAlign: "right"}]}>
                                    <Text
                                        style={Estilos.tableCellHeader}>{numberFormat(props.cabnc.Total, 2, 3, ',', '.')}</Text>
                                </View>
                            </View>
                            }

                        </View>
                    </View>
                </View>

                {/* <View style={Estilos.footer} fixed>
                  <View style={Estilos.footer_seccion_1}>
                      <Text style={Estilos.cell_etiqueta}>Observaciones:</Text>
                      <Text  style={Estilos.cell}>{props.cabnc.DescripciónTipoNCD}</Text>
                  </View>
                  <View style={Estilos.footer_seccion_2}>
                      <View style={Estilos.footer_seccion_2_seccion}><Text>Gestor de Compras:</Text></View>
                      <View style={Estilos.footer_seccion_2_seccion}><Text>Aprobado Por:</Text></View>
                      <View style={Estilos.footer_seccion_2_seccion}><Text>Área Almacén:</Text></View>
                  </View>
              </View> */}

                <Text style={Estilos.pageNumber} render={({pageNumber, totalPages}) => (
                    `${pageNumber} / ${totalPages}`
                )} fixed/>
            </Page>

        </Document>

    )
}

export default RptNC;
