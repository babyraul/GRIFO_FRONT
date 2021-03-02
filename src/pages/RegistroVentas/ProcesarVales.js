import React, {Component} from "react";
import swal from "sweetalert";
import {
    IGV,
    ICBPER,
    TRIBUTO,
    CONTADO,
    IVAP, PRECIO_VALE
} from "../../Global";

import Modal from "../../componentes/Modal.js";

import {RUC, BOLETA, FACTURA} from "../../Global.js";
import {
    notificationPrecioCosto, notificationStock0,
    notificationFacturaRUC, notificationPreProcesarValeVacia, notificationClienteNoExiste,
    notificationCantidadNegativa,
    notificationConfigBoletaRUC, notificationBoletaVarios,
    notificationPrecioMenorAICBPER, notificationNoHayProducto
} from '../../componentes/Preventas/PreVentaNotify'
import PreProcesarValesModalDescuentos from "./PreProcesarValesModalDescuentos.js";
import printA4 from "../../helpers/A4";
import printTicket from "./Ticket";
import BuscarClientePorDoc from '../../componentes/Preventas/BuscarClientePorDoc'
import ModalCliente from '../../componentes/clientes/ClienteModal';
import ClienteNuevo from '../../componentes/clientes/ClientesNuevo';
import ListaProductos from '../../componentes/Preventas/ListaProductos'
import calcularVenta, {setPreciosYDescuento, setValorUnitario} from "../../helpers/calcularVenta.js";
import ProcesarValesListCarrito from "./ProcesarValesListCarrito";
import PageLoading from "../../componentes/PageLoading";
import ModalBuscarCliente from "../../componentes/Preventas/ModalBuscarCliente";
import {BotonAdd} from "../../componentes/Plantillas/Botones";
import Notify from "../../componentes/Notify";
import ModalImprimirReporte from "./ModalImprimirReporte";
import {enviaremail} from "../../helpers/funcionesGlobales";
import {crearDocPDF} from "../../helpers/A4";
import ReactExport from "react-data-export";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class ProcesarVales extends Component {
    constructor(props) {
        super(props);
        this.state = {
            dataProductos: { //dataProducto.productosVale
                productosVale: []
            },
            dataProductosPreMostrar: { //dataDetalle.item
                productosVale: []
            },
            dataProductosMostrar: { //detallePreventa.detalleItem
                productosVale: []
            },
            crearRegistro: true,
            loading: true,
            BoletaRuc: "",
            error: null,
            buscar: "",
            Documento: "99999999",
            dataCliente: [],
            IdCliente: "",
            Estado: "GENERANDO",
            Codigo: "ABC",
            IdMoneda: 1,
            TipoCambio: 1,
            TasaIGV: IGV,
            TasaICBPER: ICBPER,
            Total: 1,
            IdModalidadPago: 1,
            IdTipoDocumentoSunat: 4,
            Alias: "",
            habilitarProcesar: true,
            IdAlmacen: null,
            almacenes: {
                resuts: []
            },
            RUSS: "",
            filtroTipoStock: 4,
            tipoLista: 1,
            modalClienteIsOpen: false,
            newPreProcesarValeId: "",
            totalMonto: 0,
            Gravado: 0,
            Inafecto: 0,
            ICBPERPreventa: 0,
            Exonerado: 0,
            IGVPreventa: 0,
            Gratuitas: 0,
            IVAP: 0,
            ISC: 0,
            statusModalDescuento: false,
            statusModalSearchCliente: false,
            ItemDescuento: "",
            DescuentoTotal: null,
            Observacion: null,
            statusModalImprimirReporte: false,
            aperturarCaja: false,
            ClickPagar: true,
            contadorClicksaddProductoInList: 0,

            preventa: {},
            detallePreventa: [],
            IdPreventa: this.props.match.params.IdPreventa,
            Pagos: [],
            TipoComprobante: null,
            Descuento: null,
            Vuelto: null,
            IdRegistroVenta: null,
            Venta: null,
            DetallesVenta: [],
            Subtotales: [],
            Gravadas: [],
            Exoneradas: [],
            Inafectas: [],
            ICBPERArray: [],
            TotalGravadas: 0.0,
            TotalExoneradas: 0.0,
            TotalInafectas: 0.0,
            TotalICBPER: 0.0,
            TotalIGV: 0.0,
            IGVs: [],
            TotalPagado: 0.0,
            Redirect: null,
            datosProdsExcel: this.getDataConfForReportExcel([])
        };

        //Thonyy
        this.getProductosPorProcesar = this.getProductosPorProcesar.bind(this);
        this.DocChange = this.DocChange.bind(this);
        this.AddProductoInList = this.AddProductoInList.bind(this)
        this.porProcesarChange = this.porProcesarChange.bind(this);
        this.handleClickBuscar = this.handleClickBuscar.bind(this)
        this.handleCloseBuscar = this.handleCloseBuscar.bind(this)
        this.precioUnidadChange = this.precioUnidadChange.bind(this);
        this.RestarCantidadDet = this.RestarCantidadDet.bind(this);
        this.AgregarCantidadDet = this.AgregarCantidadDet.bind(this);
        this.RemoveProductoInList = this.RemoveProductoInList.bind(this);
        this.AgregarCamposList = this.AgregarCamposList.bind(this)
        this.ceroSiNoHayNumeroPorProcesar = this.ceroSiNoHayNumeroPorProcesar.bind(this)
        this.ceroSiNoHayNumeroPrecioUnidad = this.ceroSiNoHayNumeroPrecioUnidad.bind(this)
        this.activar = this.activar.bind(this)
        this.confirmarStock = this.confirmarStock.bind(this)
        this.actualizarStock = this.actualizarStock.bind(this)
        this.cambiarStockPorPresentacion = this.cambiarStockPorPresentacion.bind(this)
        this.onChangeCheckBoxGratuito = this.onChangeCheckBoxGratuito.bind(this)
        this.AsignarValorDoc = this.AsignarValorDoc.bind(this)
        this.handleCloseImprimirReporte = this.handleCloseImprimirReporte.bind(this)
        this.handleSavePDF = this.handleSavePDF.bind(this);
        this.handlePrintTicket = this.handlePrintTicket.bind(this);
        this.handleEnterKeyUp = this.handleEnterKeyUp.bind(this);
        this.asignarTurno = this.asignarTurno.bind(this);
    }

    componentDidMount = async () => {
        this.asignarTurno();
        this.getRUSS();
        this.getAlmacenes()
            .then(() => {
                this.getProductosPorProcesar();
                this.fetchDataReporteExcel();
            })
        this.getConfigBoletasRuc();
        await Promise.all([
            await this.TraerClientePorDoc(this.state.Documento),
        ]).then(() => this.NewPreProcesarVales())

        // this.intervalo=setInterval(this.getProductosPorProcesar,1000)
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

    componentWillUnmount() {
        clearInterval(this.intervalo)
    }

    asignarTurno = async () => {
        const response = await fetch(`/api/vales/asignarTurno`);
        const data = await response.json();
        // console.log(data.respuesta)
        this.setState({
            aperturarCaja: data.respuesta
        })
        if (data.respuesta == false) {
            Notify("Por favor, debe aperturar una caja", "error", 2000)
            this.props.history.push('/AperturarTurnosMovcaja')

        }
        // //

    }

    onChangeCheckBoxGratuito = (e, item) => {
        const {checked} = e.target;
        item.checked = checked
        item.Gratuito = checked ? 1 : 0

        if (checked) {
            this.getAfectacionIdGratuita(item)
        } else {
            const itemInicial = this.state.dataProductos.productosVale.find(findItem => {
                return (
                    findItem.IdProducto == item.IdProducto
                    && findItem.IdStock == item.IdStock
                    && findItem.IdPresentacion == item.IdPresentacion
                    // && findItem.IdAlmacen == item.IdAlmacen
                    && findItem.IdTipoStock == item.IdTipoStock
                    && findItem.IdPrecioPlantilla == item.IdPrecioPlantilla
                )
            })
            item.IdAfectacionIgv = itemInicial.IdAfectacionIgv
            this.setState(this.state.dataProductosMostrar)
            // console.log(this.state.dataProductosMostrar)
            this.ActualizarDetallePreProcesarVales(item)
        }
        // console.log(item)
        this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale)
    }

    AsignarValorDoc(dataCliente) {
        // console.log(dataCliente)
        this.setState({
            Documento: dataCliente.NroTipoDocumento
        })
        this.TraerClientePorDoc(dataCliente.NroTipoDocumento)
    }

    getAfectacionIdGratuita = async (item) => {
        this.setState({loading: true, error: null});
        try {
            // console.log(item.IdGrupoClasificacionIgv)
            const response = await fetch(`/api/vales/getIdAfectacionIgvByGrupoIgv/${item.IdGrupoClasificacionIgv}`);
            const IdAfectacionIgv = await response.json();
            // console.log(IdAfectacionIgv.IdAfectacionIgv.IdAfectacionIgv)
            item.Descuento = 0
            item.IdAfectacionIgv = IdAfectacionIgv.IdAfectacionIgv.IdAfectacionIgv
            this.setState(this.state.dataProductosMostrar)
            // console.log(this.state.dataProductosMostrar)
            this.ActualizarDetallePreProcesarVales(item)
        } catch (error) {
            // console.log(error)
            this.setState({loading: false, error: error});
        }
    }

    getConfigBoletasRuc = async () => {
        this.setState({loading: true, error: null});
        try {
            /************* 45 = CONFIG. PERMIIR VENDER BOLETA CON RUC ************* */
            const response = await fetch(`/api/preVentas/getConfEmpresa/${45}`);
            const data = await response.json();
            this.setState({BoletaRuc: data[0].Estado})
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    NewPreProcesarVales = async () => {
        //console.log(this.state)
        this.setState({loading: true, error: null});

        try {
            await fetch("/api/vales/add", {
                method: "POST",
                body: JSON.stringify({
                    IdCliente: this.state.IdCliente,
                    Estado: this.state.Estado,
                    Codigo: this.state.Codigo,
                    IdMoneda: this.state.IdMoneda,
                    TipoCambio: this.state.TipoCambio,
                    TasaIGV: this.state.TasaIGV,
                    TasaICBPER: this.state.TasaICBPER,
                    Descuento: this.state.Descuento,
                    Total: this.state.totalMonto,
                    IdModalidadPago: this.state.IdModalidadPago,
                    IdTipoDocumentoSunat: this.state.IdTipoDocumentoSunat,
                    Alias: this.state.Alias
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            }).then(res => res.json())
                .then(data => {
                    /**TRAE EL NUEVO IDPREVENTA, RESULTADO DEL STOREDPROCEDURE*/
                    this.setState({
                        newPreProcesarValeId: data
                    })
                    this.saveClienteInProcesarVale(this.state.IdCliente)
                    // console.log(this.state.newPreProcesarValeId)
                })
                .catch(err => console.log(err));

        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
    }

    getRUSS = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/vales/getEmpresaByUser`);
            const data = await response.json();
            // console.log(data[0].EsRuss)
            this.setState({RUSS: data[0].EsRuss})
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    async getAlmacenes() {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch("/api/almacenes/AlmacenBySucursal");
            const data = await response.json();
            this.setState({
                loading: false,
                almacenes: data,
                IdAlmacen: data.results[0].IdAlmacen
            });
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    getBotonTipoComprobante = (IdTipoDocumentoSunat, NombreDocSunat) => {
        /********LOS BOTONES DE BOLETA Y FACTURA SE MUESTRAN NORMAL**** */
        if (IdTipoDocumentoSunat != 2) {
            return (
                <React.Fragment>
                    <button
                        type="button"
                        className={
                            this.state.IdTipoDocumentoSunat === IdTipoDocumentoSunat
                                ? "preventa__tipo--comprobante--item--active"
                                : "preventa__tipo--comprobante--item"
                        }
                        value={this.state.IdTipoDocumentoSunat}
                        onClick={() => this.handleTipoComprobante(IdTipoDocumentoSunat)}
                    >
                        {NombreDocSunat}
                    </button>
                </React.Fragment>
            )
        } else {
            /******PARA EL BOTON FACTURA, SI NO ES RUSS LO MUESTRA, SINO NO MUESTRA NADA**** */
            if (this.state.RUSS == "Inactivo") {
                return (
                    <React.Fragment>
                        <button
                            type="button"
                            className={
                                this.state.IdTipoDocumentoSunat === IdTipoDocumentoSunat
                                    ? "preventa__tipo--comprobante--item--active"
                                    : "preventa__tipo--comprobante--item"
                            }
                            value={this.state.IdTipoDocumentoSunat}
                            onClick={() => this.handleTipoComprobante(IdTipoDocumentoSunat)}
                        >
                            {NombreDocSunat}
                        </button>
                    </React.Fragment>
                )
            }
        }
    }

    InputPrecioVentaChange = (event, item) => {
        const listaItems = this.state.dataProductosMostrar.productosVale
        const key = listaItems.indexOf(item)

        const {value} = event.target;
        if (listaItems[key].Tributos.includes(TRIBUTO.ICBPER)) {
            if (value >= ICBPER) {
                listaItems[key].PrecioVenta = parseFloat(value)
                const {
                    PrecioVenta,
                    Tributos,
                    TasaISC,
                    Cantidad,
                    Gratuito,
                    Descuento
                } = item

                const itemcalculo = {
                    PrecioVenta,
                    Tributos,
                    TasaISC,
                    Cantidad,
                    Gratuito,
                    Descuento
                }
                // //
                const newValorUnitario = setValorUnitario(itemcalculo)
                // //
                listaItems[key].ValorUnitario = newValorUnitario

                if (item.mensaje == "") {
                    listaItems[key].Total = value * listaItems[key].Cantidad //- listaItems[key].Descuento
                    ////
                    this.setState(this.state.dataProductosMostrar)
                    this.montoTotalDetalle(listaItems)
                }
                ////
                this.ActualizarDetallePreProcesarVales(listaItems[key])
            } else {
                notificationPrecioMenorAICBPER()
                this.setState({
                    ClickPagar: true
                })
            }
        } else {
            if (value >= 0) {
                listaItems[key].PrecioVenta = parseFloat(value)
                const {
                    PrecioVenta,
                    Tributos,
                    TasaISC,
                    Cantidad,
                    Gratuito,
                    Descuento
                } = item

                const itemcalculo = {
                    PrecioVenta,
                    Tributos,
                    TasaISC,
                    Cantidad,
                    Gratuito,
                    Descuento
                }

                const newValorUnitario = setValorUnitario(itemcalculo)

                listaItems[key].ValorUnitario = newValorUnitario

                if (item.mensaje == "") {
                    listaItems[key].Total = value * listaItems[key].Cantidad
                    this.setState(this.state.dataProductosMostrar)
                    this.montoTotalDetalle(listaItems)
                }
                this.ActualizarDetallePreProcesarVales(listaItems[key])
            } else {
                listaItems[key].PrecioVenta = parseFloat(value * -1)
            }
        }
    }

    montoTotalDetalle = (items) => {
        //
        const lista = items.map(item => {
            const {
                ValorUnitario,
                PrecioVenta,
                Tributos,
                TasaISC,
                Cantidad,
                Gratuito,
                Descuento,
                IdAfectacionIgv
            } = item
            return ({
                ValorUnitario,
                PrecioVenta,
                Tributos,
                TasaISC,
                Cantidad,
                Gratuito,
                Descuento,
                IdAfectacionIgv
            })
        })

        const PreProcesarVales = {
            Items: lista
        }
        // //
        const ventaCalculada = calcularVenta(PreProcesarVales)
        // //
        this.setState({
                Gravado: ventaCalculada.Gravadas.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }),
                Inafecto: ventaCalculada.Inafectas.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }),
                Exonerado: ventaCalculada.Exoneradas.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }),
                IGVPreventa: ventaCalculada.IGV.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }),
                Gratuitas: ventaCalculada.Gratuitas.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }),
                totalMonto: ventaCalculada.Total,
                ICBPERPreventa: ventaCalculada.ICBPER.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }),
                IVAP: ventaCalculada.IVAP.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }),
                ISC: ventaCalculada.ISC.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })
            }
            , () => this.ActualizarPreProcesarValesMontoInDB()
        )
    }

    ActualizarPreProcesarValesMontoInDB() {
        //console.log(this.state.newPreProcesarValeId)
        try {
            fetch(`/api/vales/PreProcesarValesUpdateMonto/${this.state.newPreProcesarValeId}`, {
                method: "PUT",
                body: JSON.stringify({
                    Total: this.state.totalMonto
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
                .then(res => res.json())
                .catch(err => console.log(err));
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    BotonTipoLista = (tipoLista, NombreTipoLista) => {
        return (
            <React.Fragment>
                <button
                    type="button"
                    className={
                        this.state.tipoLista === tipoLista
                            ? "preventa__tipo--comprobante--item--active"
                            : "preventa__tipo--comprobante--item"
                    }
                    value={this.state.tipoLista}
                    onClick={() => this.handleTipoLista(tipoLista)}
                >
                    {NombreTipoLista}
                </button>
            </React.Fragment>
        )
    }

    AddProductoInList = async (item) => {

        //VER SI HAY STOCK DISPONIBLE
        const Stock = this.StockDisponible(item)
        console.log(Stock)
        if (Stock >= 1) {
            this.state.dataProductosPreMostrar.productosVale.push(item)
            this.setState(this.state.dataProductosPreMostrar)

            const listaItems = this.state.dataProductosMostrar.productosVale

            //ENCONTRAR EL ELEMENTO EN EL ARRAY DEL DETALLE
            const findItemArray = listaItems.find(findItem => {
                /**SI EL IDSTOCK E IDPRESENTACION SON IGUALES ENTONCES YA EXISTE
                 * EN EL ARRAY Y RETORNA ESE ITEM********************************/
                return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                )
            })

            /*******SI EL ELEMENTO NO EXISTE EN EL ARRAY, LO AGREGA*********/
            if (!findItemArray) {
                /****NUEVO ARRAY CON CANTIDAD, MONTO  Y OTROS AGREGADO AL ELEMENTO****/
                let detProd = this.state.dataProductosPreMostrar.productosVale.map(dp => ({
                    ...dp,
                    // Stock:dp.Stock / dp.TipoCambio, //Aca se hace la conversion por tipo de cambio solo que se va a mostrar en pantalla porProcesar
                    Cantidad: 1,
                    PrecioVenta: Math.round(dp.Precio * 100) / 100,
                    Total: dp.Precio,
                    mensaje: "",
                    IdDetallePreProcesarVale: "",
                    Tributos: dp.Tributos,
                    checked: 0
                    // SubTotal:0,
                    // añadirProcesar:true, //Este va a evaluar si se procesa el producto o no. (disabled => true)
                }))
                /**SE AGREGA AL STATE SOLO EL ULTIMO ELEMENTO DE DETPROD QUE ES EL ULTIMO AGREGADO** */
                this.state.dataProductosMostrar.productosVale.push(detProd[detProd.length - 1])
                this.setState(this.state.dataProductosMostrar)
                this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale)
                this.AddDetallePreProcesarVales(detProd[detProd.length - 1])

            } else {//SI YA EXISTE, AUMENTA EN CANTIDAD 1
                findItemArray.Cantidad++
                findItemArray.Total = findItemArray.Cantidad * findItemArray.PrecioVenta
                this.setState(this.state.dataProductosMostrar)
                this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale)
                this.ActualizarDetallePreProcesarVales(findItemArray)
                this.ActualizarStockValePreProcesarVale(item, -1)
            }
            // console.log("aaaaaaaaaa", this.state.dataProductosMostrar)
        } else {
            notificationStock0(item)
        }
    }

    ActualizarStockValePreProcesarVale = (item, variacionStock) => {
        const listaProducto = this.state.dataProductos.productosVale
        let findStockComprometido = ""
        findStockComprometido = listaProducto.find(findItem => {
            return (findItem.IdProducto == item.IdProducto && findItem.IdPresentacion == item.IdPresentacion
                && findItem.IdAlmacen == item.IdAlmacen
                && findItem.IdPrecioPlantilla == item.IdPrecioPlantilla)
        })
        // console.log(findStockComprometido)
        try {
            fetch(`/api/vales/editStockValePreProcesarVales/${findStockComprometido.IdStock}`, {
                method: "PUT",
                body: JSON.stringify({
                    variacionStock: variacionStock * item.TipoCambio
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    ActualizarDetallePreProcesarVales = async (item) => {

        try {
            await fetch(`/api/vales/editDet/${item.IdDetallePreProcesarVale}`, {
                method: "PUT",
                body: JSON.stringify({
                    IdPreProcesarVale: this.state.newPreProcesarValeId,
                    IdStock: item.IdStock,
                    IdPresentacion: item.IdPresentacion,
                    Cantidad: item.Cantidad,
                    Total: item.Total,
                    PrecioVenta: item.PrecioVenta,
                    Precio: item.Precio,
                    ValorUnitario: item.ValorUnitario,
                    Descuento: item.Descuento,
                    Gratuito: item.Gratuito,
                    IdAfectacionIgv: item.IdAfectacionIgv
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            }).then(res => res.json())
                .then(data => console.log(data))
                .catch(err => {
                    console.log(err);
                    this.ActualizarDetallePreProcesarVales(item)
                })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    AddDetallePreProcesarVales = (item) => {
        this.setState({loading: true, error: null});
        try {
            fetch("/api/vales/addDetalle", {
                method: "POST",
                body: JSON.stringify({
                    IdPreProcesarVale: this.state.newPreProcesarValeId,
                    Cantidad: item.Cantidad,
                    Total: item.Total,
                    IdStock: item.IdStock,
                    IdPresentacion: item.IdPresentacion,
                    IdAfectacionIgv: item.IdAfectacionIgv,
                    Descuento: 0,
                    PrecioReferencial: item.Precio,
                    PrecioVenta: item.PrecioVenta,
                    TipoCambio: item.TipoCambio,
                    IdAlmacen: item.IdAlmacen,
                    ValorUnitario: item.ValorUnitario
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            }).then(res => res.json())
                .then(data => {
                    /*TRAE EL NUEVO IDDETALLEPREVENTA, RESULTADO DEL STOREDPROCEDURE*/
                    item.IdDetallePreProcesarVale = data
                    this.setState(this.state.dataProductosMostrar)
                })
                .catch(err => console.log(err));
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
        this.ActualizarStockValePreProcesarVale(item, -1)

    }

    RemoveDetallePreProcesarVale = item => {
        this.setState({loading: true, error: null});

        try {
            fetch(`/api/vales/deleteDetPreProcesarVale/${item.IdDetallePreProcesarVale}`, {
                method: "DELETE",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
        // }
    }

    RemoveProductoInList(item) {
        this.state.dataProductosPreMostrar.productosVale.splice(this.state.dataProductosPreMostrar.productosVale.indexOf(item), 1)
        this.setState(this.state.dataProductosPreMostrar)

        this.state.dataProductosMostrar.productosVale.splice(this.state.dataProductosMostrar.productosVale.indexOf(item), 1)
        this.setState(this.state.dataProductosPreMostrar)
        this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale)

        this.RemoveDetallePreProcesarVale(item)

        this.ActualizarStockValePreProcesarVale(item, item.Cantidad)
    }

    AgregarCantidadDet(item) {

        const Stock = this.StockDisponible(item)
        console.log(Stock)
        if (Stock >= 1) {
            const listaItems = this.state.dataProductosMostrar.productosVale
            const key = listaItems.indexOf(item)

            listaItems[key].Cantidad++

            // FindPrecioPorMayor(this.state.dataProductos.productos,item)

            listaItems[key].Total = listaItems[key].Cantidad * listaItems[key].Precio
            this.setState(this.state.dataProductosMostrar)
            this.montoTotalDetalle(listaItems)
            this.ActualizarDetallePreProcesarVales(item)
            this.ActualizarStockValePreProcesarVale(item, -1)

        } else {
            notificationStock0(item)
            this.setState({
                ClickPagar: true
            })
        }

    }

    RestarCantidadDet(item) {
        const listaItems = this.state.dataProductosMostrar.productosVale
        const key = listaItems.indexOf(item)

        if (listaItems[key].Cantidad > 1) {
            listaItems[key].Cantidad--

            // FindPrecioPorMayor(this.state.dataProductos.productos,item)

            listaItems[key].Total = listaItems[key].Cantidad * listaItems[key].Precio
            this.setState(this.state.dataProductosMostrar)
            this.montoTotalDetalle(listaItems)

            this.ActualizarDetallePreProcesarVales(item)
            this.ActualizarStockValePreProcesarVale(item, 1)
        }

    }

    InputCantidadDetalleChange = (event, item) => {
        // console.log(event.target)
        const Stock = this.StockDisponible(item)

        const listaItems = this.state.dataProductosMostrar.productosVale
        const key = listaItems.indexOf(item)

        const {value} = event.target;

        const variacionStock = value - listaItems[key].Cantidad

        if (value > -0.1) {
            if (Stock > variacionStock) {
                listaItems[key].Cantidad = value

                // FindPrecioPorMayor(this.state.dataProductos.productos,item)
                // listaItems[key].PrecioVenta=listaItems[key].PrecioVenta.toLocaleString("en", {
                //     minimumFractionDigits: 2,
                //     maximumFractionDigits: 2
                //     })
                listaItems[key].Total = value * listaItems[key].PrecioVenta

                this.setState(this.state.dataProductosMostrar)
                this.montoTotalDetalle(listaItems)
                this.ActualizarDetallePreProcesarVales(listaItems[key])
                this.ActualizarStockValePreProcesarVale(listaItems[key], 0 - variacionStock)

            } else {
                notificationStock0(item)
                this.setState({
                    ClickPagar: true
                })
            }
        } else {
            notificationCantidadNegativa()
            this.setState({
                ClickPagar: true
            })
        }

    };

    handleChange = (e) => {
        this.setState({
            buscar: e.target.value
        });
    }
    getProductosPorProcesar = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/vales/productosVale`);
            const data = await response.json();
            // console.log(data)
            this.setState({
                loading: false,
                dataProductos: data
            });

            // this.AgregarCamposList(data.productosVale)
            await this.TributosInProductos(data.productosVale)
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    /********************************************* */
    /**CALCULAR EL PRECIO CON IGV SI CORRESPONDE** */
    /********************************************* */
    TributosInProductos = async (productos) => {
        for (let i = 0; i < productos.length; i++) {
            productos[i].Tributos = JSON.parse(productos[i].Tributos)
            const itemCalculado = setPreciosYDescuento(productos[i])
            productos[i].Precio = itemCalculado.PrecioVenta
            productos[i].Gratuito = parseInt(productos[i].Gratuito)
        }
        // console.log(productos)
        this.setState(this.state.dataProductos)
    }


    confirmarStock = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/vales/confirmarStockVales`);
            const data = await response.json();
            this.setState({
                datastockproductosVales: data
            });
            //console.log(this.state.datastockproductosVales); //El que va a tener los nuevos stocks
            this.actualizarStock()
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }
    actualizarStock = () => {
        let posicion = -1
        const listaItems = this.state.dataProductos.productosVale

        this.state.dataProductosMostrar.productosVale.map(item => { //Recorre la lista de productos que se muestra
            posicion = posicion + 1 //Para seleccionar los productos de la lista que no se muestra per oque es la base para los calculos
            if (item.porProcesar >= 0) { //Se va a actualizar el stock de todos los productos
                //console.log(item.NombreProducto," - ",item.NombrePresentacion)
                this.state.datastockproductosVales.stockproductosVale.map(item2 => { //Recorre la lista de los nuevos stock por productos
                    if (this.state.dataProductos.productosVale[posicion].IdProducto == item2.IdProducto //Se hace la comparacion del stock nuevo con el stock de la lista no visible (que se usa para hacer los calculos)
                        && this.state.dataProductos.productosVale[posicion].IdPresentacion == item2.IdPresentacion
                        && this.state.dataProductos.productosVale[posicion].IdPrecioPlantilla == item2.IdPrecioPlantilla
                        && this.state.dataProductos.productosVale[posicion].IdStock == item2.IdStock
                        && this.state.dataProductos.productosVale[posicion].IdAlmacen == item2.IdAlmacen) {

                        if (this.state.dataProductos.productosVale[posicion].Stock == item2.Stock) { //Evaluar si ha cambiado el stock en la lista no visible o no
                            //si no ha cambiado, mostrar el boton "Procesar"

                            this.setState({
                                habilitarProcesar: false //Hidden=false
                            })
                        } else {
                            //si cambió, se actualiza el nuevo stock y se debe evaluar nuevamente si la cantidad por procesar es menor al nuevo stock,
                            // console.log(item2)
                            // console.log(listaItems[posicion].Stock, " -> ", item2.Stock)
                            listaItems[posicion].Stock = item2.Stock / this.state.dataProductosMostrar.productosVale[posicion].TipoCambio //se cambia en la lista no visible para recalcular todo los tipo de cambio
                            this.state.dataProductosMostrar.productosVale[posicion].Stock = (item2.Stock / this.state.dataProductosMostrar.productosVale[posicion].TipoCambio) - (this.state.dataProductosMostrar.productosVale[posicion].porProcesar * this.state.dataProductosMostrar.productosVale[posicion].TipoCambio)
                            this.setState(this.state.dataProductos)

                        }
                    }
                })
            }
        })
        this.setState({
            habilitarProcesar: false //Hidden=false
        })
    }

    AgregarCamposList = async (filtrarProductos, item) => {
        // let posicion = -1
        // let testeo = listaItems.map(dp=>({
        //   ...dp,
        //   mostrarenLista:true, //Aca se hace la conversion por tipo de cambio solo que se va a mostrar en pantalla
        // }))

        // listaItems.map(obj => {
        //   listaItems.map(obj2 => {
        //     if(obj.IdProducto == obj2.IdProducto && obj.IdPrecioPlantilla == obj2.IdPrecioPlantilla && obj.IdPrecioPlantilla == 4 && obj.IdPresentacion == obj2.IdPresentacion && obj.IdTipoStock == obj2.IdTipoStock && obj.IdAlmacen == obj2.IdAlmacen){
        //       testeo.push(obj)
        //       return
        //       // {console.log(obj, obj2, true)}
        //     }else if (obj.IdProducto == obj2.IdProducto && obj.IdPrecioPlantilla != obj2.IdPrecioPlantilla && obj.IdPresentacion == obj2.IdPresentacion && obj.IdTipoStock == obj2.IdTipoStock && obj.IdAlmacen == obj2.IdAlmacen)
        //       {console.log(false)
        //         return
        //     }else{
        //       return
        //     }
        //   })
        // })
        //  console.log(testeo)
        /*
        let detProd=this.state.dataProductosPreMostrar.productosVale.map(dp=>({
                        ...dp,
                        Stock:dp.Stock / dp.TipoCambio, //Aca se hace la conversion por tipo de cambio solo que se va a mostrar en pantalla
                        porProcesar:1,
                        precioUnidad:dp.Precio,
                        Total:dp.Precio,
                        // SubTotal:0,
                        // añadirProcesar:true, //Este va a evaluar si se procesa el producto o no. (disabled => true)
                      }
                      ))

        */


        //   for (let i = 0; i < listaItems.length; i++) {
        //     // console.log("producto ",i)
        //     const item = this.state.dataProductos.productosVale.find( findProducto =>{
        //         return(
        //             findProducto.IdStock == listaItems[i].IdStock &&
        //             findProducto.IdPresentacion == listaItems[i].IdPresentacion &&
        //             findProducto.IdPrecioPlantilla == 4
        //         )
        //     })
        //     if (item) {
        //         let detProd= this.state.dataProductos.productosVale.map(dp=>({
        //             ...dp,
        //             Stock:dp.Stock / dp.TipoCambio, //Aca se hace la conversion por tipo de cambio solo que se va a mostrar en pantalla
        //             porProcesar:0,
        //             precioUnidad:dp.Precio,
        //             SubTotal:0,
        //             añadirProcesar:true //Este va a evaluar si se procesa el producto o no. (disabled => true)
        //         }))

        //          this.state.dataProductosMostrar.productosVale.push(detProd[i])
        //     }
        // }

        // this.setState(
        //   this.state.dataProductosMostrar
        // )

// console.log(this.state.dataProductosMostrar.productosVale)
    }


    DocChange = (e) => {

        this.setState({
            Documento: e.target.value
        }, () => {
            if (this.state.Documento.length == 8 ||
                this.state.Documento.length == 11 ||
                this.state.Documento.length == 9) {
                this.TraerClientePorDoc(this.state.Documento)
                if (this.state.Documento.length == 8 ||
                    this.state.Documento.length == 9) {
                    this.handleTipoComprobante(4)
                }
            }
        });
    }

    handleTipoComprobante(IdTipoDocumentoSunat) {
        /******FACTURA SE PUEDE CON RUC, BOLETA/VALE CON AMBOS********* */
        switch (IdTipoDocumentoSunat) {
            case 2:
                if (this.state.Documento.length === 11 && this.state.IdCliente != 0) {
                    this.setState({
                        IdTipoDocumentoSunat: IdTipoDocumentoSunat,
                        // filtroTipoStock:1,
                        // checkfiltroTipoStock:true
                    });
                } else {
                    notificationFacturaRUC()
                    this.setState({
                        ClickPagar: true
                    })
                }
                break;
            case 4:
                this.setState({
                    IdTipoDocumentoSunat: IdTipoDocumentoSunat,
                    // filtroTipoStock:1,
                    // checkfiltroTipoStock:true
                });
                break;
            default:
                this.setState({
                    IdTipoDocumentoSunat: IdTipoDocumentoSunat
                });
                break;
        }
    }

    TraerClientePorDoc = async (DNI) => {
        try {
            await fetch(`/api/preVentas/traerCliente/${DNI}`)
                .then(res => res.json())
                .then(data => {

                    this.setState({
                        loading: false,
                        /**SI EXISTE EL CLIENTE ES = A DATA[0] Y SI NO, ES 0*/
                        dataCliente: data[0] ? data[0] : 0,
                        IdCliente: data[0] ? data[0].IdCliente : 0,
                        /**VACIA LA LISTA DE PRODUCTOS POR CLIENTE PARA LUEGO
                         * VOLVERLA A LLENAR CON EL NUEVO IDCLIENTE A TRAER
                         */
                    });
                    if (data[0]) {
                        this.saveClienteInProcesarVale(this.state.IdCliente)
                    }
                });

            //Mandar a guardar este Id a la base
            // console.log(this.state.newPreProcesarValeId)

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }
    saveClienteInProcesarVale = async (cliente) => {
        // console.log(this.state.newPreProcesarValeId)
        try {
            await fetch(`/api/vales/saveCliente/${this.state.newPreProcesarValeId}`, {
                method: "PUT",
                body: JSON.stringify({
                    IdCliente: cliente
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
                .then(res => res.json())
                .catch(err => console.log(err));
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    AliasChange = e => {
        this.setState({
            Alias: e.target.value
        });
    }

    calcularTotal = () => {
        let temp = 0; //Arreglar la suma del total
        this.state.dataProductosMostrar.productosVale.map(item => {
            if (item.SubTotal != 0) { //En caso que un producto se pueda seleccionar con precio 0.
                //console.log(item)
                temp = item.SubTotal + temp
            }
        })
        this.setState({
            Total: temp
        })
        // console.log("this.state.dataProductosMostrar - ",this.state.dataProductosMostrar)
    }

    porProcesarChange = (event, item) => {
        const listaItems = this.state.dataProductosMostrar.productosVale
        const key = listaItems.indexOf(item)
        // console.log("key: ",key," - event.target: ",event.target.value)
        listaItems[key].porProcesar = event.target.value
        listaItems[key].SubTotal = event.target.value * listaItems[key].precioUnidad
        listaItems[key].Stock = (this.state.dataProductos.productosVale[key].Stock / this.state.dataProductos.productosVale[key].TipoCambio) - (event.target.value) //dataProducto no va a cambiar porque se ha hecho una copia que es dataProductosMostrar
        this.setState(this.state.dataProductosMostrar)


    }
    precioUnidadChange = (event, item) => {
        const listaItems = this.state.dataProductosMostrar.productosVale
        const key = listaItems.indexOf(item)
        // console.log("key: ",key," - event.target: ",event.target.value)
        listaItems[key].precioUnidad = event.target.value
        listaItems[key].SubTotal = event.target.value * listaItems[key].porProcesar
        this.setState(
            this.state.dataProductosMostrar,
        )
        // console.log(event.target)
    }

    ceroSiNoHayNumeroPorProcesar = (e, item) => { // ON BLUR del campo (porProcesar)
        const listaItems = this.state.dataProductosMostrar.productosVale
        const key = listaItems.indexOf(item)
        // console.log("listaItems[key]", listaItems[key])

        if (e.target.value == null || e.target.value == '' || e.target.value > this.state.dataProductos.productosVale[key].Stock || e.target.value <= 0) {
            e.target.value = 0
            listaItems[key].porProcesar = 0
            listaItems[key].precioUnidad = this.state.dataProductos.productosVale[key].Precio
            listaItems[key].añadirProcesar = true
            listaItems[key].Stock = (this.state.dataProductos.productosVale[key].Stock / this.state.dataProductos.productosVale[key].TipoCambio)
            listaItems[key].SubTotal = 0
        } else { //si cumple y esta listo para push a la lista para procesar
            this.cambiarStockPorPresentacion(e.target.value, listaItems[key].TipoCambio, item)
            listaItems[key].añadirProcesar = false
        }
        this.calcularTotal();
        this.setState(this.state.dataProductosMostrar)
    }

    cambiarStockPorPresentacion = (porProcesar, tipoCambio, item) => {
        //Evaluar si el tipo de cambio es menor o mayor, si es menor lo que ya esta, si es amayor falta

        // console.log(porProcesar, " ", item)
        this.state.dataProductosMostrar.productosVale.map(producto => {
            if (producto.IdProducto == item.IdProducto && producto.IdStock == item.IdStock && producto.IdTipoStock == 4 && item.IdPrecioPlantilla == 4 && producto.IdAlmacen == item.IdAlmacen && producto.IdPresentacion != item.IdPresentacion && producto.IdPresentacion < item.IdPresentacion) {
                producto.Stock = (producto.Stock / producto.TipoCambio) - (porProcesar * tipoCambio)
            }
            this.setState(this.state.dataProductosMostrar)
        })
    }

    ceroSiNoHayNumeroPrecioUnidad = (e, item) => { // ON BLUR del campo (precioUnidad)
        const listaItems = this.state.dataProductosMostrar.productosVale
        const key = listaItems.indexOf(item)
        // console.log("listaItems[key]", listaItems[key])

        if (e.target.value == null || e.target.value == '' || e.target.value < 0) {
            e.target.value = 0
            listaItems[key].precioUnidad = this.state.dataProductos.productosVale[key].Precio
            listaItems[key].SubTotal = 0
            this.setState(this.state.dataProductosMostrar)
        } else {
            this.calcularTotal();
        }

    }
    activar = (e, item) => {
        return true
    }
    handleCloseModal = () => {
        this.setState({modalClienteIsOpen: false})
    }
    StockDisponible = producto => {
        // console.log(producto.Stock)
        const listaProducto = this.state.dataProductos.productosVale
        const findStockVale = listaProducto.find(findItem => {
            return (findItem.IdProducto == producto.IdProducto &&
                findItem.IdPresentacion == producto.IdPresentacion
                && findItem.IdAlmacen == producto.IdAlmacen)
        })
        return ((findStockVale.Stock / producto.TipoCambio))
    }

    async handleGenerarPreProcesarVales(IdPreProcesarVale) {
        this.setState({
            ClickPagar: false
        })
        if (this.state.BoletaRuc == 1) {
            if (this.state.dataCliente.IdTipoDocumento == RUC && this.state.IdTipoDocumentoSunat == BOLETA) {
                const willGenerar = await swal({
                    title: "¿Está seguro?",
                    text: "¿Generar una Boleta con RUC?",
                    icon: "warning",
                    buttons: true,
                    dangerMode: true,
                    closeOnClickOutside: false
                });
                if (willGenerar) {
                    this.GenerarPreProcesarVales(IdPreProcesarVale)
                } else {
                    this.setState({
                        ClickPagar: true
                    })
                }
            } else {
                this.GenerarPreProcesarVales(IdPreProcesarVale)

            }
        } else {
            if (this.state.dataCliente.IdTipoDocumento == RUC && this.state.IdTipoDocumentoSunat == BOLETA) {
                notificationConfigBoletaRUC()
                this.setState({
                    ClickPagar: true
                })
            } else {
                this.GenerarPreProcesarVales(IdPreProcesarVale)
            }
        }

    }

    GenerarPreProcesarVales = async (IdPreProcesarVale) => {
        // console.log(IdPreProcesarVale)
        //
        this.setState({loading: true, error: null});
        if (this.state.dataProductosMostrar.productosVale.length == 0) {
            notificationPreProcesarValeVacia()
            this.setState({
                ClickPagar: true
            })
        } else {
            if (this.state.IdCliente != 0) {
                if (this.state.dataCliente.NroTipoDocumento == "99999999"
                    && this.state.IdTipoDocumentoSunat == BOLETA && this.state.totalMonto >= 700) {
                    notificationBoletaVarios()
                    this.setState({
                        ClickPagar: true
                    })
                } else {
                    try {

                        fetch(`/api/vales/GenerarPreProcesarVale/${IdPreProcesarVale}`, {
                            method: "PUT",
                            body: JSON.stringify({
                                Estado: "GENERADO",
                                IdCliente: this.state.IdCliente,
                                Total: this.state.totalMonto,
                                Alias: this.state.Alias,
                                IdTipoDocumentoSunat: this.state.IdTipoDocumentoSunat,
                            }),
                            headers: {
                                Accept: "application/json",
                                "Content-Type": "application/json"
                            }
                        })
                            .then(res => res.json())
                            .then(async (respuesta) => {
                                this.setState({
                                    Estado: "GENERADO"
                                })
                                console.log(respuesta)
                                //
                                Notify("Procesando... por favor esperar", "warning", 2000);
                                const ventacalculada = await this.calcularVenta(respuesta) //Descuento = Input Descuento
                                // console.log("ventacalculada ", ventacalculada)
                                //
                                await this.registrarVenta(ventacalculada)

                            }) // /pagos/${IdPreProcesarVale}
                            .catch(err => console.log(err));

                    } catch (error) {
                        this.setState({
                            loading: false,
                            error: error
                        });
                    }
                }
            } else {
                notificationClienteNoExiste()
                this.setState({
                    ClickPagar: true
                })
            }
        }
    }

    async registrarVenta(ventaCalculada) {
        // console.log(this.state.IdTipoDocumentoSunat)
        await fetch("/api/ventas/new", {
            method: "POST",
            body: JSON.stringify({
                IdCliente: this.state.IdCliente,
                IdTipoOperacion: this.state.newPreProcesarValeId,
                TipoTabla: "PreProcesarVales",
                Estado: this.state.Estado,
                IdModalidadPago: CONTADO,
                IdTipoComprobante: this.state.IdTipoDocumentoSunat,
                IdMoneda: this.state.IdMoneda,
                TipoCambio: this.state.TipoCambio,
                TasaIGV: this.state.TasaIGV,
                TasaICBPER: this.state.TasaICBPER,
                DescuentoTotal: ventaCalculada.Descuento,
                Gravadas: ventaCalculada.Gravadas,
                Exoneradas: ventaCalculada.Exoneradas,
                Inafectas: ventaCalculada.Inafectas,
                ICBPER: ventaCalculada.ICBPER,
                Exportacion: 0.0,
                Total: ventaCalculada.Total,
                Vuelto: 0.0,
                Observacion: "",
                IGV: ventaCalculada.IGV,
                ISC: ventaCalculada.ISC,
                Gratuitas: ventaCalculada.Gratuitas,
                PorcentajeDescuento: ventaCalculada.PorcentajeDescuento,
                IVAP: ventaCalculada.IVAP,
                TasaIVAP: ventaCalculada.TasaIVAP,
                TasaISC: ventaCalculada.ISC,
                Redondeo: 0 //Ya que deivy comenta que no importa el redondeo al procesar productos
            }),
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
            }
        })
            .then(this.setState({isLoading: false}))
            .then(response => response.json())
            .then(async responseData => {
                const [[table_data], [header]] = responseData;
                let error = false;
                if (header._estado) error = header._estado;
                else if (header._estadoRegistroVentas !== true)
                    error = header._estadoRegistroVentas;
                if (error) {
                    swal("ERROR", error, "error");
                } else {
                    const [{IdRegistroVenta}] = table_data;

                    this.setState({IdRegistroVenta: IdRegistroVenta});

                    await this.saveDetalleVenta(ventaCalculada, IdRegistroVenta);

                    // Promise.all([
                    //   this.getVenta(IdRegistroVenta),
                    //   this.getDetalleVenta(IdRegistroVenta),

                    // ]);
                    // //
                    let [Venta, DetalleVenta] = await Promise.all([
                        this.getVenta(IdRegistroVenta),
                        this.getDetalleVenta(IdRegistroVenta),

                    ]);
                    await this.handleEnviarVenta(IdRegistroVenta)

                    await this.handleEnviarEmail(IdRegistroVenta, DetalleVenta, Venta)
                    //this.props.history.push('/gestionpreventas')
                }
            })
            .catch(error => {
                console.log(error);
                // this.setState({ error, isLoading: false });
            });
    }

    async handleEnviarVenta(IdRegistroVentas) {
        await this.sendxml(IdRegistroVentas);

    }

    async sendxml(IdRegistroVentas) {
        // console.log(IdRegistroVentas)
        try {
            const response = await fetch(`/api/configFactElectronica/ce/${IdRegistroVentas}`);
            const xmlresponse = await response.json();
//  console.log(xmlresponse)
            this.setState({xmlresponse: xmlresponse.respuesta, isLoading: false});
            return xmlresponse;
        } catch (error) {
            this.setState({error, isLoading: false});
        }
    }

    async handleEnviarEmail(IdRegistroVenta, DetalleVenta, Venta) {
        //ENVIAR CORREO *******
        //traer registro de venta para cuerpo de email
        const response = await fetch(
            `/api/configFactElectronica/RegistroVenta/${IdRegistroVenta}`
        );
        const dataCorreo = await response.json();
        var docpdf = await crearDocPDF(DetalleVenta, Venta);
        await enviaremail(dataCorreo.data[0], docpdf);
        // FIN ENVIAR CORREO
    }

    async getVenta(IdRegistroVenta) {
        // await fetch(`/api/ventas/get/${IdRegistroVenta}`)
        //   .then(response => response.json())
        //   .then(
        //     Venta =>{
        //       this.setState({
        //         Venta: Venta.respuesta[0],
        //         isLoading: false
        //       })
        //     // swal("¡CORRECTO!", "Venta Registrada", "success")
        try {
            const response = await fetch(`/api/ventas/get/${IdRegistroVenta}`);
            const Venta = await response.json();
            this.setState({
                Venta: Venta.respuesta[0],
                isLoading: false,
            });
            // Notify("¡CORRECTO! Venta Registrada");
            swal({
                title: '¡CORRECTO!',
                text: `Venta Registrada. ¿Desea imprimir el boucher?`,
                icon: 'success',
                buttons: [
                    'No',
                    'Si'
                ],
            }).then((isConfirm) => {
                //
                if (isConfirm) {
                    // console.log("ver que se hace")
                    this.setState({
                        statusModalImprimirReporte: true,
                    })
                    return Venta.respuesta[0];
                    //this.props.history.push(`/registrosventas`) se hace para un tema de vista, para que no se redirija antes de
                } else {
                    this.props.history.push(`/registrosventas`)
                }
            })

        } catch (error) {
            this.setState({error, isLoading: false});
        }
    }

    async getDetalleVenta(IdRegistroVenta) {
        try {
            const response = await fetch(`/api/ventas/detalles/${IdRegistroVenta}`);
            const DetallesVenta = await response.json();
            this.setState({
                DetallesVenta: DetallesVenta.respuesta,
                isLoading: false,
            });
            return DetallesVenta.respuesta;
        } catch (error) {
            this.setState({error, isLoading: false});
        }
    }

    async saveDetalleVenta(ventaCalculada, IdRegistroVenta) {
        const Items = ventaCalculada.Items.map(detalle => {
            return [
                IdRegistroVenta,
                detalle.IdStock,
                detalle.Cantidad,
                detalle.PrecioReferencial,
                detalle.PrecioVenta,
                detalle.IdAfectacionIgv,
                detalle.IdPresentacion,
                detalle.Total,
                detalle.Descuento,
                detalle.TipoCambio,
                detalle.ISC,
                detalle.IGV,
                detalle.ICBPER,
                detalle.IVAP,
                detalle.TasaISC,
                detalle.ValorUnitario,
                detalle.DescuentoSI,
                detalle.Gratuito
            ];
        });

        // console.log("saveDetalleVenta - ",Items);

        try {
            const response = await fetch(`/api/ventas/detalles/new`, {
                method: "POST",
                body: JSON.stringify({
                    Items
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            });
            const respuesta = await response.json();
            this.setState({
                respuestaDetallesVenta: respuesta.respuesta,
                isLoading: false
            });
            return respuesta;
        } catch (error) {
            this.setState({error, isLoading: false});
        }
    }

    handleDescuento = async (e) => {
        this.setState({
            DescuentoTotal: Number(e.target.value)
        });
        // const ventacalculada = await this.calcularVenta(respuesta) //Descuento = Input Descuento
        // this.setState({
        //   Total: round(ventaCalculada.Total, 2),
        //   TotalInafectas: ventaCalculada.Inafectas,
        //   TotalExoneradas: ventaCalculada.Exoneradas,
        //   TotalGravadas: ventaCalculada.Gravadas,
        //   TotalIGV: ventaCalculada.IGV,
        //   TotalICBPER: ventaCalculada.ICBPER,
        //   ISC: ventaCalculada.ISC,
        //   IVAP: ventaCalculada.IVAP ,
        //   Gratuitas: ventaCalculada.Gratuitas
        // });


    }

    calcularVenta = async (respuesta) => {

        // aquiii
        const TasaIGV = respuesta.respuesta[0].TasaIGV;
        const TasaICBPER = respuesta.respuesta[0].TasaICBPER;
        const TasaIVAP = IVAP;
        const Descuento = this.state.DescuentoTotal;
        // console.log("this.state.dataProductosMostrar.productosVale ", this.state.dataProductosMostrar.productosVale)

        const datosParaCalculo = {
            Descuento,
            TasaIGV,
            TasaICBPER,
            TasaIVAP,
            Items: this.state.dataProductosMostrar.productosVale.map(detalle => {
                // console.log({...detalle})
                return {
                    ValorUnitario: detalle.ValorUnitario,
                    Cantidad: detalle.Cantidad,
                    Descuento: detalle.Descuento,
                    Tributos: detalle.Tributos,
                    TasaISC: detalle.TasaISC,
                    IdStock: detalle.IdStock,
                    // PrecioReferencial: detalle.PrecioReferencial,
                    IdAfectacionIgv: detalle.IdAfectacionIgv,
                    IdPresentacion: detalle.IdPresentacion,
                    TipoCambio: detalle.TipoCambio,
                    Gratuito: detalle.Gratuito
                }
            })
        }
        const venta = calcularVenta(datosParaCalculo)

        return venta;
    }

    setActiveInputDoc = () => {

    }

    handleObservaciones = (e) => {
        this.setState({
            Observaciones: e.target.value
        });
    }

    handleOpenModalDescuento = (item) => {
        this.setState({
            statusModalDescuento: true,
            ItemDescuento: item
        })
    }
    handleOnCloseModalDescuento = () => {
        this.setState({
            statusModalDescuento: false
        })
    }

    handleClickNuevo = () => {
        this.setState({
            modalClienteIsOpen: true,
            itemcliente: {
                ...this.state.itemcliente,
                idcliente: null,
            }
        })

    }

    handleClickBuscar = () => {
        this.setState({
            statusModalSearchCliente: true
        })
    }

    FindPrecioCosto = item => {
        // console.log(item)
        //
        // item.PrecioVenta = item.PrecioVenta.toLocaleString("en", {
        //     minimumFractionDigits: 2,
        //     maximumFractionDigits: 2
        //     })
        //console.log(item.PrecioVenta,item.PrecioCosto)

        if (item.PrecioVenta < item.PrecioCosto) {
            item.mensaje = `PRECIO INGRESADO ${item.PrecioVenta} ES MENOR AL PRECIO DE COSTO DEL PRODUCTO ${item.PrecioCosto}`
            item.PrecioVenta = Math.round(item.PrecioCosto * 100) / 100
            item.Total = item.PrecioVenta * item.Cantidad - item.Descuento

            //console.log(item.Total)
            notificationPrecioCosto(item)
            item.mensaje = ""

            if (item.Tributos.includes(TRIBUTO.ICBPER)) {
                if (item.PrecioVenta >= ICBPER) {
                    //item.PrecioVenta = parseFloat(item.PrecioVenta)
                    const {
                        PrecioVenta,
                        Tributos,
                        TasaISC,
                        Cantidad,
                        Gratuito,
                        Descuento
                    } = item

                    const itemcalculo = {
                        PrecioVenta,
                        Tributos,
                        TasaISC,
                        Cantidad,
                        Gratuito,
                        Descuento
                    }

                    const newValorUnitario = setValorUnitario(itemcalculo)

                    item.ValorUnitario = newValorUnitario

                    if (item.mensaje == "") {
                        item.Total = item.PrecioVenta * item.Cantidad - item.Descuento
                        ////
                        this.setState(this.state.dataProductosMostrar)
                        this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale)
                    }
                    this.ActualizarDetallePreProcesarVales(item)
                } else {
                    notificationPrecioMenorAICBPER()
                    this.setState({
                        ClickPagar: true
                    })
                }

            } else {
                if (item.PrecioVenta >= 0) {
                    //item.PrecioVenta = parseFloat(item.PrecioVenta)
                    const {
                        PrecioVenta,
                        Tributos,
                        TasaISC,
                        Cantidad,
                        Gratuito,
                        Descuento
                    } = item

                    const itemcalculo = {
                        PrecioVenta,
                        Tributos,
                        TasaISC,
                        Cantidad,
                        Gratuito,
                        Descuento
                    }

                    const newValorUnitario = setValorUnitario(itemcalculo)

                    item.ValorUnitario = newValorUnitario

                    if (item.mensaje == "") {
                        item.Total = item.PrecioVenta * item.Cantidad - item.Descuento
                        ////
                        this.setState(this.state.dataProductosMostrar)
                        this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale)
                    }
                    this.ActualizarDetallePreProcesarVales(item)
                } else {
                    item.PrecioVenta = parseFloat(item.PrecioVenta * -1)
                }
            }

            //this.setState(this.state.detallePreventa)
            //this.ActualizarDetallePreProcesarVales(item)
            //this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
            //console.log(this.state.totalMonto)
        } else {
            item.mensaje = ""
        }

    }

    GetCliente = (cliente) => {
        //console.log(cliente)
        this.handleCloseBuscar()
        this.setState({
            Documento: cliente.NroTipoDocumento
        })
        this.TraerClientePorDoc(cliente.NroTipoDocumento)
    }

    handleCloseBuscar = () => {
        this.setState({
            statusModalSearchCliente: false
        })
    }

    handleCloseImprimirReporte = () => {
        this.setState({
            statusModalImprimirReporte: false
        })
        this.props.history.push(`/registrosventas`)
    }

    async handleSavePDF() {
        await printA4(this.state.DetallesVenta, this.state.Venta).then(Notify("Abriendo... espere por favor.", "success", 1500)).then(this.handleCloseImprimirReporte())

    }

    async handlePrintTicket() {
        await printTicket(this.state.DetallesVenta, this.state.Venta).then(Notify("Abriendo... espere por favor.", "success", 1500)).then(this.handleCloseImprimirReporte())
    }

    handleEnterKeyUp(event, filtrarProductos) {
        console.log(filtrarProductos)
        if (event.key === "Enter") {
            if (filtrarProductos) {
                if (filtrarProductos.length == 1) {
                    this.AddProductoInList(filtrarProductos[0])
                    this.setState({
                        buscar: ""
                    })
                } else {
                    this.setState({
                        buscar: ""
                    })
                    notificationNoHayProducto()
                }
            }
        }
    }

    render() {
        if (this.state.loading === true && this.state.dataProductos === undefined) {
            return (
                <React.Fragment>
                    <div className="d-flex justify-content-center">
                        <label>Cargando...</label>
                        <div className="spinner-border text-primary ml-3" role="status">
                            <span className="sr-only">Loading...</span>
                        </div>
                    </div>
                </React.Fragment>
            );
        }

        if (this.state.dataProductos.productosVale.length === 0 || this.state.aperturarCaja == false) {
            return (
                <React.Fragment>
                    <div>
                        <PageLoading/>
                    </div>
                </React.Fragment>
            )
        }
        let filtrarProductos = this.state.dataProductos.productosVale.filter((Listproductos) => {
            return (
                Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
                    .concat(Listproductos.CodigoBarras).concat(Listproductos.Codigo)
                    .toLowerCase().includes(this.state.buscar.toLowerCase()) && Listproductos.Stock > 0
                //Listproductos.IdPrecioPlantilla == 4 //Listproductos.IdTipoStock == 4 &&Listproductos.IdAlmacen == this.state.IdAlmacen && Listproductos.IdPrecioPlantilla == 4
            )
        })

        if (this.state.error) {
            return `Error: ${this.state.error.message}!!`;
        }
        if (filtrarProductos.length === 0) {
            return (
                <React.Fragment>
                    <div className="preventa__container">
                        <div className="preventa">

                            <div className="encabezado">
                                {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                <div className="preventa__tipo--comprobante">
                                    {this.getBotonTipoComprobante(FACTURA, "Factura")}
                                    {this.getBotonTipoComprobante(BOLETA, "Boleta")}
                                </div>
                                {/* ***************************** */}
                                {/* *************************
                                      ***BUSCAR CLIENTE POR DOC**
                                      ***************************/}
                                <BuscarClientePorDoc
                                    goBack={this.props.history.goBack}
                                    DocChange={this.DocChange}
                                    Documento={this.state.Documento}
                                    setActiveInputDoc={this.setActiveInputDoc}
                                    TraerClientePorDoc={this.TraerClientePorDoc}
                                    dataCliente={this.state.dataCliente}
                                    handleClickNuevo={this.handleClickNuevo}
                                    handleClickBuscar={this.handleClickBuscar}
                                    handleCloseBuscar={this.handleCloseBuscar}
                                    Alias={this.state.Alias}
                                    AliasChange={this.AliasChange}
                                />
                                <div className="PreVBuscarProducto" style={{justifyContent: 'flex-start'}}>
                                    <input type="text" placeholder="Buscar Producto"
                                           className="input__linea mr-2"
                                           value={this.state.buscar}
                                           onChange={this.handleChange}
                                           onKeyUp={(e) => this.handleEnterKeyUp(e, filtrarProductos)}
                                           autoFocus/>
                                </div>
                                <div className="form-group encabezadoPV">
                                    {/* PESTAÑAS LISTAS DE PRODUCTOS CON BOTONES*/}
                                    {/* **************************** */}
                                    <div id="tableProdPreventa" className="lista_productos">
                                        <div className="lista_productos__item">
                                            <table className="table table-hover">
                                                <thead>
                                                <tr>
                                                    <th>Producto</th>
                                                    <th>Precio</th>
                                                    <th>Stock</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                No hay coincidencias:
                                                <BotonAdd
                                                    className="ml-2"
                                                    to="/preVentas/add"
                                                    title="Agregar Nuevo Producto"
                                                >
                                                    Procesar productos</BotonAdd>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="preventa__container_data" style={{marginTop: '15px'}}>

                                <div className="preventa__cliente2">
                                    {
                                        (this.state.dataCliente.IdTipoDocumento) ?
                                            (
                                                (this.state.dataCliente.IdTipoDocumento === 1 || this.state.dataCliente.IdTipoDocumento === 7) ?
                                                    this.state.dataCliente.ApellidoPaterno
                                                        .concat(` ${this.state.dataCliente.ApellidoMaterno} ${this.state.dataCliente.PrimerNombre}`)
                                                    : this.state.dataCliente.RazonSocial
                                            )
                                            : "CLIENTE NO REGISTRADO"
                                    }
                                </div>
                                <ProcesarValesListCarrito
                                    dataProductosMostrar={this.state.dataProductosMostrar} //
                                    InputCantidadDetalleChange={this.InputCantidadDetalleChange}
                                    handleOpenModalDescuento={this.handleOpenModalDescuento}//
                                    InputPrecioVentaChange={this.InputPrecioVentaChange}
                                    setActiveInput={this.setActiveInput}
                                    AgregarCantidadDet={this.AgregarCantidadDet}
                                    RestarCantidadDet={this.RestarCantidadDet}
                                    RemoveProductoInList={this.RemoveProductoInList}
                                    FindPrecioCosto={this.FindPrecioCosto}
                                    PrecioChange={this.PrecioChange}
                                />

                            </div>

                            {<ModalCliente isOpen={this.state.modalClienteIsOpen} onClose={this.handleCloseModal}
                                           title="NUEVO CLIENTE">
                                <ClienteNuevo onClose={this.handleCloseModal}
                                              NumeroDocumento={this.state.Documento}
                                              AsignarValorDoc={this.AsignarValorDoc}
                                />
                            </ModalCliente>}

                            {<Modal
                                isOpen={this.state.statusModalDescuento}
                                onClose={this.handleOnCloseModalDescuento}
                                handleKeyUp={this.handleKeyUp}
                            >
                                <PreProcesarValesModalDescuentos
                                    ItemDescuento={this.state.ItemDescuento}
                                    DescuentoChange={this.DescuentoChange}
                                    onChangeCheckBoxGratuito={this.onChangeCheckBoxGratuito}
                                />
                            </Modal>}
                            {<Modal
                                isOpen={this.state.statusModalSearchCliente}
                                onClose={this.handleCloseBuscar}
                                handleKeyUp={this.handleKeyUp}
                            >
                                <ModalBuscarCliente
                                    GetCliente={this.GetCliente}
                                />
                            </Modal>}
                            {<Modal
                                isOpen={this.state.statusModalImprimirReporte}
                                onClose={this.handleCloseImprimirReporte}
                                handleKeyUp={this.handleKeyUp}
                                title="Opciones de impresión"
                            >
                                <ModalImprimirReporte
                                    state={this.state}
                                    handleSavePDF={this.handleSavePDF}
                                    handlePrintTicket={this.handlePrintTicket}
                                    // GetCliente={this.GetCliente}
                                />
                            </Modal>}
                        </div>
                        <div className="totals__container">
                            <div className="totals__container--item">
                                {parseFloat(this.state.Gravado) > 0 ?
                                    <p>
                                        Gravado{" "}
                                        <strong>
                                            {this.state.Gravado.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                                {parseFloat(this.state.Inafecto) > 0 ?
                                    <p>
                                        Inafecto{" "}
                                        <strong>
                                            {this.state.Inafecto.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                                {parseFloat(this.state.Exonerado) > 0 ?
                                    <p>
                                        Exonerado{" "}
                                        <strong>
                                            {this.state.Exonerado.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                                {parseFloat(this.state.Gratuitas) > 0 ?
                                    <p>
                                        Gratuitas:{" "}
                                        <strong>
                                            {this.state.Gratuitas.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                                {parseFloat(this.state.ICBPERPreProcesarVale) > 0 ?
                                    <p>
                                        ICBPER{" "}
                                        <strong>
                                            {this.state.ICBPERPreProcesarVale.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                                {parseFloat(this.state.IGVPreProcesarVale) > 0 ?
                                    <p>
                                        IGV{" "}
                                        <strong>
                                            {this.state.IGVPreProcesarVale.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                                {parseFloat(this.state.IVAP) > 0 ?
                                    <p>
                                        IVAP <strong>
                                        {this.state.IVAP.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                    </p>
                                    : null
                                }

                                {parseFloat(this.state.ISC) > 0 ?
                                    <p>
                                        ISC:{" "}
                                        <strong>
                                            {this.state.ISC.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                            </div>
                            <div className="totals__container--item-total">
                            <span>{this.state.totalMonto
                                .toLocaleString('en-GB', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                            </span>
                            </div>
                            <div className="totals__container--item">
                                <button
                                    className="generar__boton btn btn-success"
                                    type="submit"
                                    onClick={() => this.handleGenerarPreProcesarVales(this.state.newPreProcesarValeId)}
                                    hidden={this.state.totalMonto > 0 ? false : true}
                                    disabled={this.state.ClickPagar == true ? false : true}
                                >
                                    Procesar
                                </button>
                            </div>
                        </div>
                    </div>
                </React.Fragment>
            );
        }

        return (
            <React.Fragment>
                <div className="preventa__container">
                    <div className="preventa">

                        <div className="encabezado">

                            <div className="preventa__tipo--comprobante">
                                {this.getBotonTipoComprobante(FACTURA, "Factura")}
                                {this.getBotonTipoComprobante(BOLETA, "Boleta")}
                            </div>

                            <BuscarClientePorDoc
                                goBack={this.props.history.goBack}
                                DocChange={this.DocChange}
                                Documento={this.state.Documento}
                                setActiveInputDoc={this.setActiveInputDoc}
                                TraerClientePorDoc={this.TraerClientePorDoc}
                                dataCliente={this.state.dataCliente}
                                handleClickNuevo={this.handleClickNuevo}
                                handleClickBuscar={this.handleClickBuscar}
                                handleCloseBuscar={this.handleCloseBuscar}
                                Alias={this.state.Alias}
                                AliasChange={this.AliasChange}
                            />

                            <div className="PreVBuscarProducto" style={{justifyContent: 'flex-start'}}>
                                <input type="text" placeholder="Buscar Producto"
                                       className="input__linea mr-2"
                                       value={this.state.buscar}
                                       onChange={this.handleChange}
                                       onKeyUp={(e) => this.handleEnterKeyUp(e, filtrarProductos)}
                                       autoFocus/>
                            </div>
                            <div className="form-group encabezadoPV">
                                {/* PESTAÑAS LISTAS DE PRODUCTOS CON BOTONES*/}
                                {/* **************************** */}
                                <ListaProductos
                                    listaProductos={filtrarProductos}
                                    AddProductoInList={this.AddProductoInList}
                                    StockDisponible={this.StockDisponible}
                                />

                            </div>
                        </div>

                        <div className="preventa__container_data" style={{marginTop: '15px'}}>

                            <div className="preventa__cliente2">
                                {
                                    (this.state.dataCliente.IdTipoDocumento) ?
                                        (
                                            (this.state.dataCliente.IdTipoDocumento === 1 || this.state.dataCliente.IdTipoDocumento === 7) ?
                                                this.state.dataCliente.ApellidoPaterno
                                                    .concat(` ${this.state.dataCliente.ApellidoMaterno} ${this.state.dataCliente.PrimerNombre}`)
                                                : this.state.dataCliente.RazonSocial
                                        )
                                        : "CLIENTE NO REGISTRADO"
                                }
                            </div>
                            <ProcesarValesListCarrito
                                dataProductosMostrar={this.state.dataProductosMostrar} //
                                InputCantidadDetalleChange={this.InputCantidadDetalleChange}
                                handleOpenModalDescuento={this.handleOpenModalDescuento}//
                                InputPrecioVentaChange={this.InputPrecioVentaChange}
                                setActiveInput={this.setActiveInput}
                                AgregarCantidadDet={this.AgregarCantidadDet}
                                RestarCantidadDet={this.RestarCantidadDet}
                                RemoveProductoInList={this.RemoveProductoInList}
                                FindPrecioCosto={this.FindPrecioCosto}
                                PrecioChange={this.PrecioChange}
                            />

                        </div>

                        {<ModalCliente isOpen={this.state.modalClienteIsOpen} onClose={this.handleCloseModal}
                                       title="NUEVO CLIENTE">
                            <ClienteNuevo onClose={this.handleCloseModal}
                                          NumeroDocumento={this.state.Documento}
                                          AsignarValorDoc={this.AsignarValorDoc}
                            />
                        </ModalCliente>}

                        {<Modal
                            isOpen={this.state.statusModalDescuento}
                            onClose={this.handleOnCloseModalDescuento}
                            handleKeyUp={this.handleKeyUp}
                        >
                            <PreProcesarValesModalDescuentos
                                ItemDescuento={this.state.ItemDescuento}
                                DescuentoChange={this.DescuentoChange}
                                onChangeCheckBoxGratuito={this.onChangeCheckBoxGratuito}
                            />
                        </Modal>}
                        {<Modal
                            isOpen={this.state.statusModalSearchCliente}
                            onClose={this.handleCloseBuscar}
                            handleKeyUp={this.handleKeyUp}
                        >
                            <ModalBuscarCliente
                                GetCliente={this.GetCliente}
                            />
                        </Modal>}

                        {<Modal
                            isOpen={this.state.statusModalImprimirReporte}
                            onClose={this.handleCloseImprimirReporte}
                            handleKeyUp={this.handleKeyUp}
                            title="Opciones de impresión"
                        >
                            <ModalImprimirReporte
                                state={this.state}
                                handleSavePDF={this.handleSavePDF}
                                handlePrintTicket={this.handlePrintTicket}
                                // GetCliente={this.GetCliente}
                            />
                        </Modal>}

                        {
                            this.state.datosProdsExcel.length ? (
                                <div>
                                    <ExcelFile
                                        element={
                                            <button className="boton__verdeOscuro">
                                                <i className="fas fa-file-excel"></i>
                                            </button>
                                        }
                                        filename="ReporteProductosMasVendidos"
                                    >
                                        <ExcelSheet
                                            dataSet={this.state.datosProdsExcel}
                                            name="Productos"
                                        ></ExcelSheet>
                                    </ExcelFile>
                                </div>
                            ) : null
                        }


                    </div>
                    <div className="totals__container">
                        <div className="totals__container--item">
                            {parseFloat(this.state.Gravado) > 0 ?
                                <p>
                                    Gravado{" "}
                                    <strong>
                                        {this.state.Gravado.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.Inafecto) > 0 ?
                                <p>
                                    Inafecto{" "}
                                    <strong>
                                        {this.state.Inafecto.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.Exonerado) > 0 ?
                                <p>
                                    Exonerado{" "}
                                    <strong>
                                        {this.state.Exonerado.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.Gratuitas) > 0 ?
                                <p>
                                    Gratuitas:{" "}
                                    <strong>
                                        {this.state.Gratuitas.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.ICBPERPreProcesarVale) > 0 ?
                                <p>
                                    ICBPER{" "}
                                    <strong>
                                        {this.state.ICBPERPreProcesarVale.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.IGVPreProcesarVale) > 0 ?
                                <p>
                                    IGV{" "}
                                    <strong>
                                        {this.state.IGVPreProcesarVale.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.IVAP) > 0 ?
                                <p>
                                    IVAP <strong>
                                    {this.state.IVAP.toLocaleString("en", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })}
                                </strong>
                                </p>
                                : null
                            }

                            {parseFloat(this.state.ISC) > 0 ?
                                <p>
                                    ISC:{" "}
                                    <strong>
                                        {this.state.ISC.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                </p>
                                : null
                            }
                        </div>
                        <div className="totals__container--item-total">
                            <span>{this.state.totalMonto
                                .toLocaleString('en-GB', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                            </span>
                        </div>
                        <div className="totals__container--item">
                            <button
                                className="generar__boton btn btn-success"
                                type="submit"
                                onClick={() => this.handleGenerarPreProcesarVales(this.state.newPreProcesarValeId)}
                                hidden={this.state.totalMonto > 0 ? false : true}
                                disabled={this.state.ClickPagar == true ? false : true}
                            >
                                Procesar
                            </button>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default ProcesarVales;
