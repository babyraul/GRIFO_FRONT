// import React from "react";
// import ReactTable from "react-table";
// import "react-table/react-table.css";
// import matchSorter from "match-sorter";
// import ReactExport from "react-data-export";
// import "react-moment";
// import SelectSucursal from '../PuntoVenta/SucursalesLista';
// import {convertStrToJson, decimalAdjust, doDownload} from "../../Global";

// import("react-month-picker-input/dist/react-month-picker-input.css");

// class RegistrosVentasFpay extends Component {

//     constructor(props) {
//         super(props);
//         this.state = {
//             ventas: [],
//             IdRegistroVentas: null,
//             ValidarImpresion: null,
//             ple: null,
//             Mes: null,
//             Year: null,
//             Ruc: null,
//             reportePLE: null,
//             xmlresponse: null,
//             objCE: null,
//             xml: null,
//             Venta: [],
//             DetallesVenta: [],
//             dataSucursales: [],
//             IdSucursal: 0,
//             FiltrarSucursal: false,

//             mostrarBotonesImpresion: false,
//             fechaBusqueda: moment(new Date()).format('YYYY-MM-DD'),
//             disableAnularBtn: false,
//             extImg: 'png',
//             isLoading: false,
//             table: {},
//             isActiveTurn: false,
//         };
//         this.conf = JSON.parse(window.localStorage.getItem('extraConf'))
//         this.ventaService = new VentaService();
//         this.handleVerVenta = this.handleVerVenta.bind(this);
//         this.handleSavePDFList = this.handleSavePDFList.bind(this);
//         this.handleDescargarPDF = this.handleDescargarPDF.bind(this);
//         this.exportTxtPLE = this.exportTxtPLE.bind(this);
//         this.getRUC = this.getRUC.bind(this);
//         this.downloadPLE = this.downloadPLE.bind(this);
//         this.handleEnviarVenta = this.handleEnviarVenta.bind(this);
//         this.handleEnviarAnulacion = this.handleEnviarAnulacion.bind(this);
//         this.handleEnviarCorreo = this.handleEnviarCorreo.bind(this);
//         this.TraerSucursales = this.TraerSucursales.bind(this);
//         this.traerFechaBase = this.traerFechaBase.bind(this);
//         this.RestarMontoComoMovimientoSalida = this.RestarMontoComoMovimientoSalida.bind(this);
//         this.onRegresarStock = this.onRegresarStock.bind(this);
//         this.setTablaVentasState = this.setTablaVentasState.bind(this)
//         this.onFilterVentas = this.onFilterVentas.bind(this)
//         this.handlefechaBusquedaChange = this.handlefechaBusquedaChange.bind(this);
//         this.onReportHanler = this.onReportHanler.bind(this);
//     }
// }

// export default RegistrosVentasFpay;