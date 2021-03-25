import React from "react";
import "react-moment";
import PageLoading from "../PageLoading.js";
import '../styles/PreVenta.css';
import ModalCliente from '../clientes/ClienteModal';
import Modal from "../../componentes/Modal.js";
import ClienteNuevo from '../clientes/ClientesNuevo';
import DetalleProductoCarrito from './DetalleProductoCarrito'
import ListaProductos from './ListaProductos'
import BuscarClientePorDoc from './BuscarClientePorDoc'
import {
    notificationPrecioCosto, notificationStock0,
    notificationFacturaRUC, notificationClienteNoExiste,
    notificationStockSinComprobante, notificationCantidadNegativa,
    notificationBoletaVarios, notificationConfigBoletaRUC,
    notificationDescuentoMayorTotal, notificationDescuentoGratuito,
    notificationPrecioMenorAICBPER, notificationProdValeInDetalle,
    notificationPreventaVacia, notificationNoHayProducto
} from './PreVentaNotify'
import {
    FindPrecioMenor, FindPrecioEspecial,
    FindPrecioFamiliar, GetPrecioCosto,
    FindPrecioPorMayor, FindPrecioUnitario
} from './PreciosPreventa'
import swal from "sweetalert";
import PreventaAlmacenes from "./PreventaAlmacenes"
import {RUC, BOLETA, VALE, FACTURA, TRIBUTO, ICBPER, ESTADO_PREVENTA} from "../../Global.js";
import PreventaModalDescuentos from "./PreventaModalDescuentos.js";
import {calcularVenta, setPreciosYDescuento, setValorUnitario} from "../../helpers/calcularVenta.js";
import ModalBuscarCliente from "./ModalBuscarCliente.js";
import {BotonLetras, BotonCancelar} from "../Plantillas/Botones.js";

class PreVentaEdit extends React.Component {
    constructor() {
        super();
        this.state = {
            /******************
             **PARA EL TECLADO**
             ***********/
            inputName: "",
            inputTeclado: {},
            item: {},
            //*****************/
            loading: true,
            error: null,
            buscar: "",
            IdCliente: "",
            IdEmpresa: "",
            Estado: "",
            dataProductos: {
                productos: []
            },
            Documento: "",
            filtroTipoStock: 1,
            checkfiltroTipoStock: true,
            dataDetalle: {
                respuesta: []
            },
            detallePreventa: {
                detalleItem: []
            },
            itemsConTributo: [],
            dataCliente: [],
            modalClienteIsOpen: false,
            totalMonto: 0,
            Gravado: 0,
            Inafecto: 0,
            ICBPERPreventa: 0,
            Exonerado: 0,
            IGVPreventa: 0,
            Gratuitas: 0,
            IVAP: 0,
            ISC: 0,
            IdPreventa: "",
            IdAlmacen: null,
            Codigo: "ABC",
            IdMoneda: 1,
            TasaIGV: "",
            TasaICBPER: "",
            Total: 1,
            IdModalidadPago: 1,
            IdTipoDocumentoSunat: "",
            Alias: "",
            VenderConStock: "",
            BoletaRuc: "",
            venderConListaPrecios: "",
            RUSS: "",
            StockMasVendidos: [],
            StockPorCliente: [],
            almacenes: {
                results: []
            },
            statusModal: false,
            statusModalDescuento: false,
            statusModalSearchCliente: false,
            tipoLista: 1,
            ItemDescuento: ""
        }
        this.getProductos = this.getProductos.bind(this);
        this.handleChange = this.handleChange.bind(this);
        this.DocChange = this.DocChange.bind(this)
        this.GenerarPreVenta = this.GenerarPreVenta.bind(this)
        this.handleTipoComprobante = this.handleTipoComprobante.bind(this)
        // /**FUNCION DE LOS 3 BOTONES DEL DETALLE, TIENEN QUE ESTAR PARA Q FUNCIONE
        //  ************* PORQUE ESTA EN OTRO COMPONENTE****************************
        //  ************************************************************************/
        this.AddProductoInList = this.AddProductoInList.bind(this)
        this.AgregarCantidadDet = this.AgregarCantidadDet.bind(this)
        this.RestarCantidadDet = this.RestarCantidadDet.bind(this)
        this.RemoveProductoInList = this.RemoveProductoInList.bind(this)
        this.PrecioChange = this.PrecioChange.bind(this)
        this.handleOpenModal = this.handleOpenModal.bind(this)
        this.handleOnCloseModal = this.handleOnCloseModal.bind(this)
        this.handleOpenModalDescuento = this.handleOpenModalDescuento.bind(this)
        this.handleOnCloseModalDescuento = this.handleOnCloseModalDescuento.bind(this)
        this.handleClickBuscar = this.handleClickBuscar.bind(this)
        this.handleCloseBuscar = this.handleCloseBuscar.bind(this)
        this.handleKeyUp = this.handleKeyUp.bind(this)
        this.AlmacenChange = this.AlmacenChange.bind(this)
        this.onChangeCheckBoxGratuito = this.onChangeCheckBoxGratuito.bind(this)
        this.AsignarValorDoc = this.AsignarValorDoc.bind(this)
        this.handleEnterKeyUp = this.handleEnterKeyUp.bind(this);
    }

    componentDidMount = async () => {
        const IdPreventa = this.props.match.params.IdPreventa;
        this.getRUSS()
        this.getPreventaById(IdPreventa)
            .then(() => {
                this.TraerClientePorDoc(this.state.Documento)
                this.getProductos()
                    .then(() => {
                        this.getConfigBoletasRuc();
                        this.getAlmacenes()
                        this.getDetallePreventa(IdPreventa)
                            .then(() => {
                                this.getProductosPorCliente()
                                this.getProductosMasVendidos()
                                this.getConfigVendeConStock()
                                this.getAlmacenes()
                                this.getConfigVendeConListaPrecios();
                            })
                    })
            })
        this.intervalo = setInterval(this.getProductos, 3000)
    };

    componentWillUnmount() {
        clearInterval(this.intervalo)
    }

    getConfigVendeConStock = async () => {
        this.setState({error: null});
        try {
            /************* 9 = CONFIG. PERMITIR VENDER SIN STOCK ************* */
            const response = await fetch(`/api/preVentas/getConfEmpresa/${9}`);
            const data = await response.json();
            this.setState({VenderConStock: data[0].Estado})
        } catch (error) {
            this.setState({error: error});
        }
    }

    getConfigBoletasRuc = async () => {
        this.setState({error: null});
        try {
            /************* 45 = CONFIG. PERMITIR VENDER BOLETA CON RUC ************* */
            const response = await fetch(`/api/preVentas/getConfEmpresa/${45}`);
            const data = await response.json();
            this.setState({BoletaRuc: data[0].Estado})
        } catch (error) {
            this.setState({error: error});
        }
    }

    getConfigVendeConListaPrecios = async () => {
        this.setState({error: null});
        try {
            /************* 2 = CONFIG. PERMITE VER LA LISTA DE PRECIOS EN EL DETALLE (HOVER) ************* */
            const response = await fetch(`/api/preVentas/getConfEmpresa/${2}`);
            const data = await response.json();
            //console.log(data[0].Estado)
            this.setState({venderConListaPrecios: data[0].Estado})
        } catch (error) {
            this.setState({error: error});
        }
    }

    getRUSS = async () => {
        this.setState({error: null});
        try {
            const response = await fetch(`/api/preVentas/getEmpresaByUser`);
            const data = await response.json();
            this.setState({RUSS: data[0].EsRuss})
        } catch (error) {
            this.setState({error: error});
        }
    }

    async getPreventaById(IdPreventa) {
        this.setState({error: null});
        try {
            const response = await fetch(
                `/api/gestionPreventas/preventa/${IdPreventa}`
            );
            const preventa = await response.json();

            if (preventa.respuesta[0].Estado === ESTADO_PREVENTA.PROCESADA || preventa.respuesta[0].Estado === ESTADO_PREVENTA.CANCELADA)
                return this.props.history.push(`/gestionpreventas`);


            this.setState({
                IdPreventa: preventa.respuesta[0].IdPreventa,
                Total: preventa.respuesta[0].Total,
                IdCliente: preventa.respuesta[0].IdCliente,
                IdEmpresa: preventa.respuesta[0].IdEmpresa,
                Estado: preventa.respuesta[0].Estado,
                TasaICBPER: preventa.respuesta[0].TasaICBPER,
                TasaIGV: preventa.respuesta[0].TasaIGV,
                Alias: preventa.respuesta[0].Alias,
                Documento: preventa.respuesta[0].NroTipoDocumento,
                IdTipoDocumentoSunat: preventa.respuesta[0].IdTipoDocumentoSunat
            })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }

    }

    async getAlmacenes() {
        this.setState({error: null});
        try {
            const response = await fetch("/api/almacenes/AlmacenBySucursal");
            const data = await response.json();
            this.setState({
                almacenes: data,
                IdAlmacen: data.results[0].IdAlmacen
            });
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    async getDetallePreventa(IdPreventa) {

        try {
            const response = await fetch(`/api/gestionPreventas/detallepreventa/${IdPreventa}`);
            const data = await response.json();
            //console.log(data)
            this.setState({
                loading: false,
                dataDetalle: data
            });
            //console.log(this.state.dataDetalle.respuesta)
            this.MostrarListaDetalle(this.state.dataDetalle.respuesta)
        } catch (error) {
            this.setState({loading: false, error: error});
        }

    }

    MostrarListaDetalle = async (listaItems) => {
        //console.log(listaItems)
        for (let i = 0; i < listaItems.length; i++) {
            const item = this.state.dataProductos.productos.find(findProducto => {
                return (
                    findProducto.IdStock == listaItems[i].IdStock &&
                    findProducto.IdPresentacion == listaItems[i].IdPresentacion &&
                    findProducto.IdPrecioPlantilla == 2
                )
            })
            if (item) {
                let detProd = this.state.dataDetalle.respuesta.map(dp => ({
                    ...dp,
                    mensaje: "",
                    IdTipoStock: dp.IdTipoStock,
                    IdPrecioPlantilla: item.IdPrecioPlantilla,
                    Simbolo: item.Simbolo,
                    Tributos: JSON.parse(listaItems[i].Tributos),
                    TasaISC: item.TasaISC,
                    PrecioEspecial: FindPrecioEspecial(this.state.dataProductos.productos, listaItems[i]),
                    PrecioFamiliar: FindPrecioFamiliar(this.state.dataProductos.productos, listaItems[i]),
                    PrecioCosto: GetPrecioCosto(this.state.dataProductos.productos, listaItems[i]),
                    PrecioMenor: FindPrecioMenor(this.state.dataProductos.productos, listaItems[i]),
                    checked: listaItems[i].Gratuito == 1 ? true : false,
                    IdUnidad: item.IdUnidad
                }))
                this.state.detallePreventa.detalleItem.push(detProd[i])
            }
        }

        this.setState(this.state.detallePreventa)
        //console.log(this.state.detallePreventa)
        this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
    }

    montoTotalDetalle = (items) => {
        //console.log(items)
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

        const Preventa = {
            Items: lista
        }
        //console.log(Preventa)
        // debugger
        const ventaCalculada = calcularVenta(Preventa)
        // debugger
        //console.log(ventaCalculada)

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
        }, () => this.ActualizarPreventaMontoInDB())

    }

    ActualizarPreventaMontoInDB() {
        try {
            fetch(`/api/preVentas/PreventaUpdateMonto/${this.state.IdPreventa}`, {
                method: "PUT",
                body: JSON.stringify({
                    Total: this.state.totalMonto
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
                .then(res => res.json()/*,console.log(this.state.totalMonto)*/)
                .catch(err => console.log(err));
        } catch (error) {
            this.setState({error: error});
        }
    }

    getProductos = async () => {
        this.setState({error: null});
        try {
            const response = await fetch(`/api/preVentas/`);
            const productos = await response.json();
            this.setState({
                dataProductos: productos
            });
            await this.TributosInProductos(this.state.dataProductos.productos)
        } catch (error) {
            this.setState({error: error});
            console.log("getProductos error: ", error)
        }
        //console.log(this.state.dataProductos)
        //console.log(this.state.IdAlmacen)
    }

    getProductosMasVendidos = async () => {
        this.setState({error: null});
        try {
            const response = await fetch(`/api/preVentas/getProductosMasVendidos`);
            const data = await response.json();
            this.ListaStockMasVendido(data.productos)

        } catch (error) {
            this.setState({error: error});
        }
    }

    getProductosPorCliente = async () => {
        this.setState({error: null});

        try {
            const response = await fetch(`/api/preVentas/getProductosPorCliente/${this.state.IdCliente}`);
            const data = await response.json();

            this.ListaStockPorCliente(data.productos)
        } catch (error) {
            this.setState({error: error});
        }
    }

    ListaStockPorCliente = async (data) => {

        const listaProducto = this.state.dataProductos.productos
        for (let i = 0; i < data.length; i++) {
            let findItemArray = listaProducto.filter((Listproductos) => {
                return (
                    Listproductos.IdStock == data[i].IdStock
                )
            })
            if (findItemArray) {
                for (let j = 0; j < findItemArray.length; j++) {
                    this.state.StockPorCliente.push(findItemArray[j])
                }
            }
        }
        this.setState(this.state.StockPorCliente)
    }

    ListaStockMasVendido(data) {
        const listaProducto = this.state.dataProductos.productos
        for (let i = 0; i < data.length; i++) {
            let findItemArray = listaProducto.filter((Listproductos) => {
                return (
                    Listproductos.IdStock == data[i].IdStock
                )
            })
            if (findItemArray) {
                for (let j = 0; j < findItemArray.length; j++) {
                    this.state.StockMasVendidos.push(findItemArray[j])
                }
            }
        }
        this.setState(this.state.StockMasVendidos)
    }

    TraerClientePorDoc = async (DNI) => {
        try {
            await fetch(`/api/preVentas/traerCliente/${DNI}`)
                .then(res => res.json())
                .then(data => {

                    this.setState({
                        /**SI EXISTE EL CLIENTE ES = A DATA[0] Y SI NO, ES 0*/
                        dataCliente: data[0] ? data[0] : 0,
                        IdCliente: data[0] ? data[0].IdCliente : 0,
                        /**VACIA LA LISTA DE PRODUCTOS POR CLIENTE PARA LUEGO
                         * VOLVERLA A LLENAR CON EL NUEVO IDCLIENTE A TRAER
                         */
                        StockPorCliente: []
                    });
                    if (data[0]) {
                        this.ActualizarPreventaClienteInDB(data[0].IdCliente)

                    }
                    this.getProductosPorCliente()
                });
            //console.log(this.state.dataCliente)
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    ActualizarPreventaClienteInDB = async (IdCliente) => {
        //console.log(IdCliente,this.state.IdPreventa)
        try {
            await fetch(`/api/preVentas/PreventaUpdateCliente/${this.state.IdPreventa}`, {
                method: "PUT",
                body: JSON.stringify({
                    IdCliente: IdCliente
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
                .then(res => res.json())
                .then(data => console.log(data))
                .catch(err => {
                    this.ActualizarPreventaClienteInDB(IdCliente)
                })
        } catch (error) {
            this.setState({error: error});
        }
    }

    TributosInProductos = async (productos) => {
        for (let i = 0; i < productos.length; i++) {
            productos[i].Tributos = JSON.parse(productos[i].Tributos)
            const itemCalculado = setPreciosYDescuento(productos[i])
            productos[i].Precio = itemCalculado.PrecioVenta
            productos[i].Gratuito = parseInt(productos[i].Gratuito)
        }
        this.setState(this.state.dataProductos)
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

    getBotonTipoComprobante = (IdTipoDocumentoSunat, NombreDocSunat) => {
        /********LOS BOTONES DE BOLETA Y FACTURA SE MUESTRAN NORMAL**** */
        if (IdTipoDocumentoSunat != FACTURA) {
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

    /* ***********************************************
     * ********FUNCIONES PARA EL MODAL *************
     * *****************INICIO*********************
     * ***********************************************/

    handleOpenModal() {
        this.setState({
            statusModal: true
        });
    }

    handleOpenModalDescuento(item) {
        this.setState({
            statusModalDescuento: true,
            ItemDescuento: item
        })
    }

    handleOnCloseModal() {
        this.setState({
            statusModal: false
        });
    }

    handleOnCloseModalDescuento() {
        this.setState({
            statusModalDescuento: false
        })
    }

    handleKeyUp(event) {
        if (event.key === "Escape" || event.key === "Enter") {
            this.setState({
                statusModal: false,
                statusModalDescuento: false
            });
        }
    }

    AlmacenChange(e) {
        this.setState({
            IdAlmacen: e.target.value
        });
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

    handleCloseModal = () => {
        this.setState({modalClienteIsOpen: false})
    }

    handleClickBuscar = () => {
        this.setState({
            statusModalSearchCliente: true
        })
    }

    GetCliente = (cliente) => {
        //console.log(cliente)
        this.handleCloseBuscar()
        this.setState({
            Documento: cliente.NroTipoDocumento
        })
        this.TraerClientePorDoc(cliente.NroTipoDocumento)
            .then(() => {
                if (this.state.RUSS == "Inactivo") {
                    if (this.state.dataCliente.IdTipoDocumento === 1 || this.state.dataCliente.IdTipoDocumento === 7) {
                        this.setState({
                            IdTipoDocumentoSunat: BOLETA,
                            filtroTipoStock: 1,
                            checkfiltroTipoStock: true
                        })
                    } else {
                        this.setState({
                            IdTipoDocumentoSunat: FACTURA,
                            filtroTipoStock: 1,
                            checkfiltroTipoStock: true
                        })
                    }
                }
            })
    }

    handleCloseBuscar = () => {
        this.setState({
            statusModalSearchCliente: false
        })
    }

    /* ***********************************************
    * ********FUNCIONES PARA EL MODAL *************
    * *****************FIN************************
    * ***********************************************/


    /* ***********************************************
     * FUNCIONES PARA EL TECLADO NUMERICO EN PANTALLA
     * *****************INICIO*********************
     * ***********************************************/

    onChangeAll = inputObj => {
        //console.log(typeof inputObj.Cantidad)
        //ESCRIBIR EN CANTIDAD DEL ITEM
        const Stock = this.StockDisponible(this.state.item)

        if (inputObj.Cantidad && this.state.inputName == "Cantidad") {
            const listaItems = this.state.detallePreventa.detalleItem
            const key = listaItems.indexOf(this.state.item)

            if (listaItems[key]) {

                const variacionStock = inputObj.Cantidad - listaItems[key].Cantidad

                if (parseFloat(inputObj.Cantidad) > 0) {
                    if (Stock > variacionStock || this.state.VenderConStock == 1) {

                        listaItems[key].Cantidad = parseFloat(inputObj.Cantidad)
                        listaItems[key].Total = listaItems[key].Cantidad * listaItems[key].PrecioVenta
                        this.setState(this.state.detallePreventa)
                        this.ActualizarDetallePreventa(listaItems[key])
                        this.ActualizarStockComprometidoPreventa(listaItems[key], variacionStock)

                    } else {
                        notificationStock0(this.state.item)
                    }
                } else {
                    notificationCantidadNegativa()
                }
            }
            this.montoTotalDetalle(listaItems)
        }
        if (inputObj.PrecioVenta && this.state.inputName == "PrecioVenta") {
            const listaItems = this.state.detallePreventa.detalleItem
            const key = listaItems.indexOf(this.state.item)

            if (listaItems[key]) {
                listaItems[key].PrecioVenta = parseFloat(inputObj.PrecioVenta)
                listaItems[key].Total = listaItems[key].PrecioVenta * listaItems[key].Cantidad
                this.FindPrecioCosto(this.state.item)
                this.setState(this.state.detallePreventa)
                this.ActualizarDetallePreventa(listaItems[key])
            }
            this.montoTotalDetalle(listaItems)
        }

        //ESCRIBIR EN DOCUMENTO PARA BUSCAR CLIENTE
        this.setState({
            inputTeclado: inputObj,
            Documento: inputObj.Documento
        });

    };

    setActiveInput = (e, item, inputName) => {
        //console.log(typeof item.Cantidad)
        /*item.PrecioVenta = item.PrecioVenta.toLocaleString("en", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
            })*/
        e.target.select()
        this.setState({
            inputName: inputName,
            item: item
        }, () => {
            this.state.inputTeclado.Cantidad = item.Cantidad
            this.state.inputTeclado.PrecioVenta = item.PrecioVenta

            this.setState(this.state.inputTeclado)
        });
    }

    setActiveInputDoc = (e, inputName) => {
        e.target.select()
        this.setState({
            inputName: inputName
        });
    }

    /* ************************************
     * FUNCIONES PARA EL TECLADO NUMERICO EN PANTALLA
     * ****************FIN*****************
     * ************************************/

    DocChange = (e) => {

        this.setState({
            Documento: e.target.value
        }, () => {
            if (this.state.Documento.length == 8 ||
                this.state.Documento.length == 11 ||
                this.state.Documento.length == 9) {
                this.TraerClientePorDoc(this.state.Documento)
                    .then(() => {
                        if (this.state.RUSS == "Inactivo") {
                            if (this.state.dataCliente.IdTipoDocumento === 1 || this.state.dataCliente.IdTipoDocumento === 7) {
                                this.setState({
                                    IdTipoDocumentoSunat: BOLETA,
                                    filtroTipoStock: 1,
                                    checkfiltroTipoStock: true
                                })
                            } else {
                                this.setState({
                                    IdTipoDocumentoSunat: FACTURA,
                                    filtroTipoStock: 1,
                                    checkfiltroTipoStock: true
                                })
                            }
                        }
                    })
                if (this.state.Documento.length == 8 || this.state.Documento.length == 9) {
                    this.handleTipoComprobante(4)
                }
            }
        });
    }

    AsignarValorDoc(dataCliente) {
        this.setState({
            Documento: dataCliente.NroTipoDocumento
        })
        this.TraerClientePorDoc(dataCliente.NroTipoDocumento)
    }

    AliasChange = e => {
        this.setState({
            Alias: e.target.value
        });
    }

    handleChange = (e) => {
        this.setState({
            buscar: e.target.value
        });
    }

    handleTipoLista(tipoLista) {
        this.setState({
            tipoLista: tipoLista
        })
    }

    handleTipoComprobante(IdTipoDocumentoSunat) {
        /******FACTURA SE PUEDE CON RUC, BOLETA/VALE CON AMBOS********* */
        let prodVale = this.state.detallePreventa.detalleItem.filter((detalle) => {
            return (
                detalle.IdTipoStock == 2
            )
        })
        console.log(prodVale)
        switch (IdTipoDocumentoSunat) {
            case 2:
                if (prodVale.length > 0) {
                    notificationProdValeInDetalle()
                } else {
                    if (this.state.Documento.length === 11 && this.state.IdCliente != 0) {
                        this.setState({
                            IdTipoDocumentoSunat: IdTipoDocumentoSunat,
                            filtroTipoStock: 1,
                            checkfiltroTipoStock: true
                        });
                    } else {
                        notificationFacturaRUC()
                    }
                }

                break;
            case 4:
                if (prodVale.length > 0) {
                    notificationProdValeInDetalle()
                } else {
                    this.setState({
                        IdTipoDocumentoSunat: IdTipoDocumentoSunat,
                        filtroTipoStock: 1,
                        checkfiltroTipoStock: true
                    });
                }

                break;
            default:
                this.setState({
                    IdTipoDocumentoSunat: IdTipoDocumentoSunat
                });
                break;
        }
    }

    onChangeCheckBox = e => {
        const {name, checked} = e.target;
        // console.log(checked)
        /**SI FILTRO ES 1, EL FILTRO CAMBIA A 2 Y EL CHECK A FALSE */
        if (this.state.filtroTipoStock === 1) {
            /**SOLO SE QUITARÁ EL CHECK PARA MOSTRAR STOCK SIN COMPROBNTE*
             * **********CUANDO EL TIPO DE COMPROBANTE SEA VALE********* */
            if (this.state.IdTipoDocumentoSunat === VALE) {
                this.setState({[name]: 2, checkfiltroTipoStock: checked})
            } else {
                notificationStockSinComprobante()
            }
        } else {
            /**Y SI EL FILTRO ES 2, EL FILTRO CAMBIA A 1 Y EL CHECK A TRUE */
            this.setState({[name]: 1, checkfiltroTipoStock: checked})
        }
    };

    onChangeCheckBoxGratuito = (e, item) => {
        const {checked} = e.target;
        item.checked = checked
        item.Gratuito = checked ? 1 : 0
        if (checked) {
            this.getAfectacionIdGratuita(item)
        } else {
            const itemInicial = this.state.dataProductos.productos.find(findItem => {
                return (
                    findItem.IdProducto == item.IdProducto
                    && findItem.IdStock == item.IdStock
                    && findItem.IdPresentacion == item.IdPresentacion
                    && findItem.IdAlmacen == item.IdAlmacen
                    && findItem.IdTipoStock == item.IdTipoStock
                    && findItem.IdPrecioPlantilla == item.IdPrecioPlantilla
                )
            })
            item.IdAfectacionIgv = itemInicial.IdAfectacionIgv
            this.setState(this.state.detallePreventa)
            this.ActualizarDetallePreventa(item)
        }
        this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
    }

    getAfectacionIdGratuita = async (item) => {
        this.setState({error: null});
        try {
            const response = await fetch(`/api/preVentas/getIdAfectacionIgvByGrupoIgv/${item.IdGrupoClasificacionIgv}`);
            const IdAfectacionIgv = await response.json();
            //console.log(IdAfectacionIgv.IdAfectacionIgv.IdAfectacionIgv)
            item.Descuento = 0
            item.IdAfectacionIgv = IdAfectacionIgv.IdAfectacionIgv.IdAfectacionIgv
            this.setState(this.state.detallePreventa)
            this.ActualizarDetallePreventa(item)
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    StockDisponible = producto => {
        const listaProducto = this.state.dataProductos.productos
        if (producto.IdTipoStock == 1) {

            const findStockComprometidoPreVentaCC = listaProducto.find(findItem => {
                return (findItem.IdProducto == producto.IdProducto &&
                    findItem.IdPresentacion == producto.IdPresentacion
                    && findItem.IdAlmacen == producto.IdAlmacen
                    && findItem.IdTipoStock == 3 && findItem.IdPrecioPlantilla == 2)
            })
            return (((producto.Stock / producto.TipoCambio) -
                (findStockComprometidoPreVentaCC.Stock / producto.TipoCambio)))
        } else {
            if (producto.IdTipoStock == 2) {
                const findStockComprometidoPreVentaSC = listaProducto.find(findItem => {
                    return (findItem.IdProducto == producto.IdProducto &&
                        findItem.IdPresentacion == producto.IdPresentacion
                        && findItem.IdAlmacen == producto.IdAlmacen
                        && findItem.IdTipoStock == 5 && findItem.IdPrecioPlantilla == 2)
                });
                /**ESTE IF Y SU ELSE ESTA PARA QUITAR UN VEZ TODOS TENGAN TIPOSTOCK=5 */
                if (findStockComprometidoPreVentaSC) {
                    return (((producto.Stock / producto.TipoCambio) -
                        (findStockComprometidoPreVentaSC.Stock / producto.TipoCambio)))
                } else {
                    return ((producto.Stock / producto.TipoCambio))
                }
            }
        }
    }

    AddProductoInList = async (item) => {

        //VER SI HAY STOCK DISPONIBLE
        const Stock = this.StockDisponible(item)

        if (Stock >= 1 || this.state.VenderConStock == 1) {
            this.state.dataDetalle.respuesta.push(item)
            this.setState(this.state.dataDetalle)

            const listaItems = this.state.detallePreventa.detalleItem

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
                let detProd = this.state.dataDetalle.respuesta.map(dp => ({
                    ...dp,
                    Cantidad: 1,
                    PrecioVenta: Math.round(dp.Precio * 100) / 100,
                    Total: dp.Precio,
                    mensaje: "",
                    IdDetallePreventa: "",
                    PrecioReferencial: dp.Precio,
                    Tributos: dp.Tributos,
                    PrecioEspecial: FindPrecioEspecial(this.state.dataProductos.productos, item),
                    PrecioFamiliar: FindPrecioFamiliar(this.state.dataProductos.productos, item),
                    PrecioCosto: GetPrecioCosto(this.state.dataProductos.productos, item),
                    PrecioMenor: FindPrecioMenor(this.state.dataProductos.productos, item),
                    checked: 0
                }))
                /**SE AGREGA AL STATE SOLO EL ULTIMO ELEMENTO DE DETPROD QUE ES EL ULTIMO AGREGADO** */
                this.state.detallePreventa.detalleItem.push(detProd[detProd.length - 1])
                this.setState(this.state.detallePreventa)
                this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
                this.AddDetallePreVenta(detProd[detProd.length - 1])

            } else {//SI YA EXISTE, AUMENTA EN CANTIDAD 1
                //console.log(findItemArray)
                findItemArray.Cantidad++
                findItemArray.Total = findItemArray.Cantidad * findItemArray.PrecioVenta
                FindPrecioPorMayor(this.state.dataProductos.productos, findItemArray)
                this.setState(this.state.detallePreventa)
                this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
                this.ActualizarDetallePreventa(findItemArray)
                this.ActualizarStockComprometidoPreventa(item, 1)
            }
            this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
        } else {
            notificationStock0(item)
        }
        //console.log(this.state.detallePreventa.detalleItem)
    }

    RemoveProductoInList(item) {
        //console.log(item)
        this.state.dataDetalle.respuesta.splice(this.state.dataDetalle.respuesta.indexOf(item), 1)
        this.setState(this.state.dataDetalle)

        this.state.detallePreventa.detalleItem.splice(this.state.detallePreventa.detalleItem.indexOf(item), 1)
        this.setState(this.state.dataDetalle)

        this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
        this.RemoveDetallePreVenta(item)
        this.ActualizarStockComprometidoPreventa(item, 0 - item.Cantidad)

    }

    AgregarCantidadDet(item) {
        //console.log(item)
        const Stock = this.StockDisponible(item)
        //console.log(Stock)
        if (Stock >= 1 || this.state.VenderConStock == 1) {
            const listaItems = this.state.detallePreventa.detalleItem
            const key = listaItems.indexOf(item)

            listaItems[key].Cantidad++

            FindPrecioPorMayor(this.state.dataProductos.productos, item)

            listaItems[key].Total = listaItems[key].Cantidad * listaItems[key].PrecioVenta
            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(listaItems)
            this.ActualizarDetallePreventa(item)
            this.ActualizarStockComprometidoPreventa(item, 1)

        } else {
            notificationStock0(item)
        }
    }

    RestarCantidadDet(item) {
        //console.log(item)
        const listaItems = this.state.detallePreventa.detalleItem
        const key = listaItems.indexOf(item)

        if (listaItems[key].Cantidad > 1) {
            listaItems[key].Cantidad--

            FindPrecioPorMayor(this.state.dataProductos.productos, item)

            listaItems[key].Total = listaItems[key].Cantidad * listaItems[key].PrecioVenta
            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(listaItems)

            this.ActualizarDetallePreventa(item)
            this.ActualizarStockComprometidoPreventa(item, -1)
        }
    }

    /**************************************************************************** */
    /**ACTUALIZA EL STOCK COMPROMETIDO PREVENTA SEGUN LA VARIACION EN LA CANTIDAD */
    /**************************************************************************** */
    ActualizarStockComprometidoPreventa = async (item, variacionStock) => {
        //console.log(item)
        const listaProducto = this.state.dataProductos.productos
        let findStockComprometido = ""
        if (item.IdTipoStock == 1) {
            findStockComprometido = listaProducto.find(findItem => {
                return (findItem.IdProducto == item.IdProducto && findItem.IdPresentacion == item.IdPresentacion
                    && findItem.IdAlmacen == item.IdAlmacen
                    && findItem.IdPrecioPlantilla == item.IdPrecioPlantilla && findItem.IdTipoStock == 3)
            })
        } else {
            if (item.IdTipoStock == 2) {
                findStockComprometido = listaProducto.find(findItem => {
                    return (findItem.IdProducto == item.IdProducto && findItem.IdPresentacion == item.IdPresentacion
                        && findItem.IdAlmacen == item.IdAlmacen
                        && findItem.IdPrecioPlantilla == item.IdPrecioPlantilla && findItem.IdTipoStock == 5)
                })
            }
        }

        try {
            await fetch(`/api/preVentas/editStockCompromPreV/${findStockComprometido.IdStock}`, {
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
            console.log(error)
        }
    }

    /**SELECT DE PRECIOS */
    PrecioChange = (e, item) => {
        //console.log(item)
        const listaItems = this.state.detallePreventa.detalleItem
        const key = listaItems.indexOf(item)

        const {value} = e.target;
        const precioSelected = e.nativeEvent.target[e.nativeEvent.target.selectedIndex].text
        //console.log(precioSelected)
        listaItems[key].Precio = parseFloat(value)
        listaItems[key].PrecioVenta = parseFloat(value)
        listaItems[key].Total = value * listaItems[key].Cantidad
        listaItems[key].PrecioReferencial = parseFloat(value)
        listaItems[key].ValorUnitario = FindPrecioUnitario(this.state.dataProductos.productos, item, precioSelected)
        this.setState(this.state.detallePreventa)

        this.montoTotalDetalle(listaItems)

        this.ActualizarDetallePreventa(listaItems[key])
    }

    FindPrecioCosto = item => {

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
                        //debugger
                        this.setState(this.state.detallePreventa)
                        this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
                    }
                    this.ActualizarDetallePreventa(item)
                } else {
                    notificationPrecioMenorAICBPER()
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
                        //debugger
                        this.setState(this.state.detallePreventa)
                        this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
                    }
                    this.ActualizarDetallePreventa(item)
                } else {
                    item.PrecioVenta = parseFloat(item.PrecioVenta * -1)
                }
            }

            //this.setState(this.state.detallePreventa)
            //this.ActualizarDetallePreventa(item)
            //this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
            //console.log(this.state.totalMonto)
        } else {
            item.mensaje = ""
        }

    }

    InputCantidadDetalleChange = (event, item) => {
        //console.log(item)
        const Stock = this.StockDisponible(item)

        const listaItems = this.state.detallePreventa.detalleItem
        const key = listaItems.indexOf(item)

        let variacionStock

        const {value} = event.target;
        if (listaItems[key].IdUnidad == 58 || listaItems[key].IdUnidad == 59) {
            variacionStock = Math.floor(value) - listaItems[key].Cantidad
        } else {
            variacionStock = value - listaItems[key].Cantidad
        }

        if (value > -0.1) {
            if (Stock > variacionStock || this.state.VenderConStock == 1) {
                if (listaItems[key].Descuento <= (value * listaItems[key].PrecioVenta - listaItems[key].Descuento)) {
                    if (listaItems[key].IdUnidad == 58 || listaItems[key].IdUnidad == 59) {
                        listaItems[key].Cantidad = Math.floor(value)
                    } else {
                        listaItems[key].Cantidad = value
                    }


                    FindPrecioPorMayor(this.state.dataProductos.productos, item)
                    // listaItems[key].PrecioVenta=listaItems[key].PrecioVenta.toLocaleString("en", {
                    //     minimumFractionDigits: 2,
                    //     maximumFractionDigits: 2
                    //     })
                    listaItems[key].Total = value * listaItems[key].PrecioVenta - listaItems[key].Descuento

                    this.setState(this.state.detallePreventa)
                    this.montoTotalDetalle(listaItems)

                    this.ActualizarDetallePreventa(listaItems[key])
                    this.ActualizarStockComprometidoPreventa(listaItems[key], variacionStock)
                } else {
                    notificationDescuentoMayorTotal()
                }


            } else {
                notificationStock0(item)
            }
        } else {
            notificationCantidadNegativa()
        }
    };

    InputPrecioVentaChange = (event, item) => {
        const listaItems = this.state.detallePreventa.detalleItem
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
                // debugger
                const newValorUnitario = setValorUnitario(itemcalculo)
                // debugger
                listaItems[key].ValorUnitario = newValorUnitario

                if (item.mensaje == "") {
                    listaItems[key].Total = value * listaItems[key].Cantidad - listaItems[key].Descuento
                    //debugger
                    this.setState(this.state.detallePreventa)
                    this.montoTotalDetalle(listaItems)
                }
                //debugger
                this.ActualizarDetallePreventa(listaItems[key])
            } else {
                notificationPrecioMenorAICBPER()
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
                // debugger
                const newValorUnitario = setValorUnitario(itemcalculo)
                // debugger
                listaItems[key].ValorUnitario = newValorUnitario

                if (item.mensaje == "") {
                    listaItems[key].Total = value * listaItems[key].Cantidad - listaItems[key].Descuento
                    //debugger
                    this.setState(this.state.detallePreventa)
                    this.montoTotalDetalle(listaItems)
                }
                //debugger
                this.ActualizarDetallePreventa(listaItems[key])
            } else {
                listaItems[key].PrecioVenta = parseFloat(value * -1)
            }
        }
    }

    DescuentoChange = (event, item) => {
        const listaItems = this.state.detallePreventa.detalleItem
        const key = listaItems.indexOf(item)

        const {value} = event.target;

        const variacionDescuento = value - listaItems[key].Descuento
        //console.log(variacionDescuento)
        if (listaItems[key].Gratuito == 0) {
            if (value < 0 || value == "") {
                listaItems[key].Descuento = 0
                listaItems[key].Total = listaItems[key].PrecioVenta * listaItems[key].Cantidad - listaItems[key].Descuento
                this.setState(this.state.detallePreventa)
                this.montoTotalDetalle(listaItems)
                this.ActualizarDetallePreventa(listaItems[key])
            } else {
                if (variacionDescuento <= listaItems[key].Total) {
                    listaItems[key].Descuento = value
                    listaItems[key].Total = listaItems[key].PrecioVenta * listaItems[key].Cantidad - value
                    this.setState(this.state.detallePreventa)
                    this.montoTotalDetalle(listaItems)
                    this.ActualizarDetallePreventa(listaItems[key])
                } else {
                    notificationDescuentoMayorTotal()

                }
            }
        } else {
            notificationDescuentoGratuito()
        }

    }

    AddDetallePreVenta = async (item) => {
        this.setState({error: null});
        try {
            await fetch("/api/preVentas/addDetalle", {
                method: "POST",
                body: JSON.stringify({
                    IdPreventa: this.state.IdPreventa,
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
                    //console.log("asddsa",data)
                    item.IdDetallePreventa = data
                    this.setState(this.state.detallePreventa)
                })
                .catch(err => console.log(err));
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
        this.ActualizarStockComprometidoPreventa(item, 1)

    }

    RemoveDetallePreVenta = item => {
        this.setState({error: null});

        try {
            fetch(`/api/preVentas/deleteDetPreVenta/${item.IdDetallePreventa}`, {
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
    }

    ActualizarDetallePreventa = async (item) => {
        //console.log("id",item.IdDetallePreventa)
        // console.log(item)
        try {
            await fetch(`/api/preVentas/editDet/${item.IdDetallePreventa}`, {
                method: "PUT",
                body: JSON.stringify({
                    IdPreventa: this.state.IdPreventa,
                    IdStock: item.IdStock,
                    IdPresentacion: item.IdPresentacion,
                    Cantidad: item.Cantidad,
                    Total: item.Total,
                    PrecioVenta: item.PrecioVenta,
                    Precio: item.PrecioReferencial,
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
                    this.ActualizarDetallePreventa(item)
                })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    async handleGenerarPreventa(IdPreventa) {
        let tieneProductosNoFacturables = this.tieneProductosNoFacturables(this.state.detallePreventa.detalleItem);
        let tipoDoc = this.state.IdTipoDocumentoSunat;
        if (tipoDoc > 1 && tieneProductosNoFacturables) {
            swal({
                title: "Alerta de venta",
                text: "Revise sus productos",
                icon: "warning",
                buttons: "Ok"
            });
        } else
            await this.continueSell(IdPreventa);
    }

    tieneProductosNoFacturables(dets) {
        for (let i = 0; i < dets.length; i++)
            if (!dets[i].EsFacturable)
                return true;
        return false;
    }

    async continueSell(IdPreventa) {
        if (this.state.BoletaRuc === 1) {
            if (this.state.dataCliente.IdTipoDocumento === RUC && this.state.IdTipoDocumentoSunat === BOLETA) {
                const willGenerar = await swal({
                    title: "¿Está seguro?",
                    text: "¿Generar una Boleta con RUC?",
                    icon: "warning",
                    buttons: true,
                    dangerMode: true,
                    closeOnClickOutside: false
                });
                if (willGenerar) {
                    this.GenerarPreVenta(IdPreventa)
                }
            } else {
                this.GenerarPreVenta(IdPreventa)
            }
        } else {
            if (this.state.dataCliente.IdTipoDocumento === RUC && this.state.IdTipoDocumentoSunat === BOLETA) {
                notificationConfigBoletaRUC()
            } else {
                this.GenerarPreVenta(IdPreventa)
            }
        }
    }

    GenerarPreVenta = async (IdPreventa) => {
        this.setState({error: null});
        //console.log(this.state.Total,"asdasd",this.state.totalMonto)
        let prodVale = this.state.detallePreventa.detalleItem.filter((detalle) => {
            return (
                detalle.IdTipoStock == 2
            )
        })

        let prodNOVale = this.state.detallePreventa.detalleItem.filter((detalle) => {
            return (
                detalle.IdTipoStock == 1
            )
        })
        if (this.state.detallePreventa.detalleItem.length == 0) {
            notificationPreventaVacia()
        } else {
            if (this.state.IdCliente != 0) {
                if (this.state.dataCliente.NroTipoDocumento == "99999999"
                    && this.state.IdTipoDocumentoSunat === BOLETA && this.state.totalMonto >= 700) {
                    notificationBoletaVarios()
                } else {
                    // if ((this.state.IdTipoDocumentoSunat != VALE && prodVale.length > 0) ||
                    //     (this.state.IdTipoDocumentoSunat == VALE && prodNOVale.length > 0)) {
                    //   notificationProdValeInDetalle()
                    //}else{
                    try {
                        await fetch(`/api/preVentas/GenerarPreVenta/${IdPreventa}`, {
                            method: "PUT",
                            body: JSON.stringify({
                                Estado: "GENERADO",
                                IdCliente: this.state.IdCliente,
                                Total: this.state.totalMonto,
                                Alias: this.state.Alias,
                                IdTipoDocumentoSunat: this.state.IdTipoDocumentoSunat
                            }),
                            headers: {
                                Accept: "application/json",
                                "Content-Type": "application/json"
                            }
                        })
                            .then(res => res.json())
                            .then((respuesta) => {
                                let tienePermisoCaja = window.sessionStorage.getItem('tienePermisoCaja');
                                window.sessionStorage.clear();
                                if (tienePermisoCaja === "true")
                                    this.props.history.push(`/pagos/${IdPreventa}`)
                                else
                                    this.props.history.push(`/gestionpreventas`)

                            })
                            .catch(err => console.log(err));

                    } catch (error) {
                        this.setState({
                            loading: false,
                            error: error
                        });
                    }
                    // }

                }
            } else {
                notificationClienteNoExiste()
            }
        }

    }

    handleOnDeletePreventa(listaDetalle, IdPreventa) {
        return async () => {
            const willDelete = await swal({
                title: "¿Está seguro?",
                text: "¿Borrar de Preventas no Generadas?",
                icon: "warning",
                buttons: true,
                dangerMode: true,
                closeOnClickOutside: false
            });

            if (willDelete) {
                await this.CancelarPreVenta(listaDetalle)
                    .then(() => {
                        this.DeletePreventa(IdPreventa)
                    })
            }
        };
    }

    CancelarPreVenta = async (listaDetalle) => {
        for (let i = 0; i < listaDetalle.length; i++) {
            this.ActualizarStockComprometidoPreventa(listaDetalle[i], 0 - listaDetalle[i].Cantidad)
        }
    }

    DeletePreventa = async (IdPreventa) => {
        if (this.props.location.from) {
            return this.props.history.push(this.props.location.from)
        }
        try {
            fetch(`/api/preVentas/deletePreVenta/${IdPreventa}`, {
                method: "DELETE",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
                .then(() => this.props.history.push(`/preVentas/preventasList`))
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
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
        if (this.state.loading === true/*this.state.dataProductos.productos.length===0 && this.state.dataDetalle.respuesta.length===0*/) {
            // console.log(this.state.dataProductos.productos)
            return (
                <React.Fragment>
                    <div>
                        <PageLoading/>
                    </div>
                </React.Fragment>
            )
        } else {
            let filtrarProductos
            switch (this.state.tipoLista) {
                case 1:
                    filtrarProductos = this.state.dataProductos.productos.filter((Listproductos) => {
                        return (
                            Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
                                .concat(Listproductos.CodigoBarras).concat(Listproductos.Codigo)
                                .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
                            Listproductos.IdTipoStock == this.state.filtroTipoStock && Listproductos.IdPrecioPlantilla == 2
                            && Listproductos.IdAlmacen == this.state.IdAlmacen
                        )
                    })
                    break;

                case 2:
                    filtrarProductos = this.state.StockPorCliente.filter((Listproductos) => {
                        return (
                            Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
                                .concat(Listproductos.CodigoBarras).concat(Listproductos.Codigo)
                                .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
                            Listproductos.IdTipoStock == this.state.filtroTipoStock && Listproductos.IdPrecioPlantilla == 2
                            && Listproductos.IdAlmacen == this.state.IdAlmacen
                        )
                    })
                    break;
                default:
                    filtrarProductos = this.state.StockMasVendidos.filter((Listproductos) => {
                        return (
                            Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
                                .concat(Listproductos.CodigoBarras).concat(Listproductos.Codigo)
                                .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
                            Listproductos.IdTipoStock == this.state.filtroTipoStock && Listproductos.IdPrecioPlantilla == 2
                            && Listproductos.IdAlmacen == this.state.IdAlmacen
                        )
                    })
                    break;
            }
            // console.log(filtrarProductos)
            if (this.state.error) {
                return `Error: ${this.state.error.message}!!`;
            }
            if (filtrarProductos.length === 0) {
                return (
                    <React.Fragment>
                        <div className="preventa__container">
                            <div className="preventa">

                                <div className="encabezado">
                                    <div className="preventa__tipo--comprobante">
                                        {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                        {this.getBotonTipoComprobante(FACTURA, "Factura")}
                                        {this.getBotonTipoComprobante(BOLETA, "Boleta")}
                                        {this.getBotonTipoComprobante(VALE, "Vale")}
                                        {/* ********************************************* */}
                                    </div>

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

                                    <div className="PreVBuscarProducto">
                                        {/* <button
                                    onClick={this.handleOpenModal}
                                    type="button"
                                    className="btn btn-outline-info btn-sm mr-2"
                                    title="Seleccionar Almacén"
                                    style={{alignSelf:"center"}}
                                >
                                    <i className="fa fa-warehouse" title="Seleccionar Almacén"></i>
                                </button> */}

                                        <input type="text"
                                               placeholder="Buscar Producto"
                                               className="input__linea mr-2"
                                               value={this.state.buscar}
                                               onChange={this.handleChange}
                                               onKeyUp={(e) => this.handleEnterKeyUp(e, filtrarProductos)}
                                               autoFocus
                                        />

                                        <label className="mr-2 mt-1">Stock con Comprobante</label>
                                        <label className="checkbox-togglePreventa">
                                            <div className="togglePreventa">
                                                <input
                                                    type="checkbox"
                                                    name="filtroTipoStock"
                                                    className="toggle-state"
                                                    onChange={this.onChangeCheckBox}
                                                    checked={this.state.checkfiltroTipoStock}
                                                />
                                                <div className="togglePreventa-inner">
                                                    <div className="indicator"/>
                                                </div>
                                                <div className="active-bg"/>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="form-group encabezadoPV">
                                        {/* PESTAÑAS LISTAS DE PRODUCTOS CON BOTONES*/}
                                        {/* **************************** */}
                                        <div className="preventa__tipo--comprobante">
                                            {this.BotonTipoLista(1, "General")}
                                            {this.BotonTipoLista(2, "Cliente")}
                                            {this.BotonTipoLista(3, "+Vendido")}
                                        </div>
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
                                                    <BotonLetras
                                                        className="ml-2"
                                                        to="/productos/new"
                                                        title="Agregar Nuevo Producto"

                                                    >
                                                        <i className="fas fa-plus mr-2"/>
                                                        Agregar Nuevo Producto
                                                    </BotonLetras>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                <div className="preventa__container_data">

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

                                    {/* *********************
                          ***CARRITTO DE DETALLE**
                        *************************/}
                                    <DetalleProductoCarrito
                                        venderConListaPrecios={this.state.venderConListaPrecios}
                                        detallePreventa={this.state.detallePreventa}
                                        InputCantidadDetalleChange={this.InputCantidadDetalleChange}
                                        handleOpenModalDescuento={this.handleOpenModalDescuento}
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
                                    isOpen={this.state.statusModal}
                                    onClose={this.handleOnCloseModal}
                                    handleKeyUp={this.handleKeyUp}
                                >
                                    <PreventaAlmacenes
                                        almacenes={this.state.almacenes.results}
                                        IdAlmacen={this.state.IdAlmacen}
                                        AlmacenChange={this.AlmacenChange}
                                    />
                                </Modal>}
                                {<Modal
                                    isOpen={this.state.statusModalDescuento}
                                    onClose={this.handleOnCloseModalDescuento}
                                    handleKeyUp={this.handleKeyUp}
                                >
                                    <PreventaModalDescuentos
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
                                            Gratuitas{" "}
                                            <strong>
                                                {this.state.Gratuitas.toLocaleString("en", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </strong>
                                        </p>
                                        : null
                                    }
                                    {parseFloat(this.state.ICBPERPreventa) > 0 ?
                                        <p>
                                            ICBPER{" "}
                                            <strong>
                                                {this.state.ICBPERPreventa.toLocaleString("en", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })}
                                            </strong>
                                        </p>
                                        : null
                                    }
                                    {parseFloat(this.state.IGVPreventa) > 0 ?
                                        <p>
                                            IGV{" "}
                                            <strong>
                                                {this.state.IGVPreventa.toLocaleString("en", {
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
                                            ISC{" "}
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
                                        onClick={() => this.handleGenerarPreventa(this.state.IdPreventa)}
                                    >
                                        Generar
                                    </button>
                                    {   /****SI EXISTE LOCATION.FROM, REGRESA NULL** */
                                        this.props.location.from ? null :
                                            /**Y SI NO EXISTE, REGRESA EL BOTON** */
                                            <button
                                                className="cancelar__boton btn btn-danger ml-1"
                                                onClick={this.handleOnDeletePreventa(
                                                    this.state.detallePreventa.detalleItem,
                                                    this.state.IdPreventa
                                                )}
                                            >
                                                Cancelar
                                            </button>
                                    }

                                </div>
                            </div>
                        </div>

                    </React.Fragment>
                )
            }
            return (
                <React.Fragment>

                    <div className="preventa__container">
                        <div className="preventa">

                            <div className="encabezado">
                                <div className="preventa__tipo--comprobante">
                                    {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                    {this.getBotonTipoComprobante(FACTURA, "Factura")}
                                    {this.getBotonTipoComprobante(BOLETA, "Boleta")}
                                    {this.getBotonTipoComprobante(VALE, "Vale")}
                                    {/* ********************************************* */}
                                </div>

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

                                <div className="PreVBuscarProducto">
                                    {/* <button
                                    onClick={this.handleOpenModal}
                                    type="button"
                                    className="btn btn-outline-info btn-sm mr-2"
                                    title="Seleccionar Almacén"
                                    style={{alignSelf:"center"}}
                                >
                                    <i className="fa fa-warehouse" title="Seleccionar Almacén"></i>
                                </button> */}

                                    <input
                                        type="text"
                                        placeholder="Buscar Producto"
                                        className="input__linea mr-2"
                                        value={this.state.buscar}
                                        onChange={this.handleChange}
                                        onKeyUp={(e) => this.handleEnterKeyUp(e, filtrarProductos)}
                                        autoFocus/>

                                    <label className="mr-2 mt-1">Stock con Comprobante</label>
                                    <label className="checkbox-togglePreventa">
                                        <div className="togglePreventa">
                                            <input
                                                type="checkbox"
                                                name="filtroTipoStock"
                                                className="toggle-state"
                                                onChange={this.onChangeCheckBox}
                                                checked={this.state.checkfiltroTipoStock}
                                            />
                                            <div className="togglePreventa-inner">
                                                <div className="indicator"/>
                                            </div>
                                            <div className="active-bg"/>
                                        </div>
                                    </label>

                                </div>
                                <div className="form-group encabezadoPV">
                                    {/* PESTAÑAS LISTAS DE PRODUCTOS CON BOTONES*/}
                                    {/* **************************** */}
                                    <div className="preventa__tipo--comprobante">
                                        {this.BotonTipoLista(1, "General")}
                                        {this.BotonTipoLista(2, "Cliente")}
                                        {this.BotonTipoLista(3, "+Vendido")}
                                    </div>

                                    <ListaProductos
                                        filtroTipoStock={this.state.filtroTipoStock}
                                        listaProductos={filtrarProductos}
                                        AddProductoInList={this.AddProductoInList}
                                        StockDisponible={this.StockDisponible}
                                        VenderConStock={this.state.VenderConStock}
                                    />

                                </div>

                            </div>

                            <div className="preventa__container_data">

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

                                {/* *********************
                          ***CARRITTO DE DETALLE**
                        *************************/}
                                <DetalleProductoCarrito
                                    venderConListaPrecios={this.state.venderConListaPrecios}
                                    detallePreventa={this.state.detallePreventa}
                                    InputCantidadDetalleChange={this.InputCantidadDetalleChange}
                                    handleOpenModalDescuento={this.handleOpenModalDescuento}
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
                                isOpen={this.state.statusModal}
                                onClose={this.handleOnCloseModal}
                                handleKeyUp={this.handleKeyUp}
                            >
                                <PreventaAlmacenes
                                    almacenes={this.state.almacenes.results}
                                    IdAlmacen={this.state.IdAlmacen}
                                    AlmacenChange={this.AlmacenChange}
                                />
                            </Modal>}
                            {<Modal
                                isOpen={this.state.statusModalDescuento}
                                onClose={this.handleOnCloseModalDescuento}
                                handleKeyUp={this.handleKeyUp}
                            >
                                <PreventaModalDescuentos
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
                                        Gratuitas{" "}
                                        <strong>
                                            {this.state.Gratuitas.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                                {parseFloat(this.state.ICBPERPreventa) > 0 ?
                                    <p>
                                        ICBPER{" "}
                                        <strong>
                                            {this.state.ICBPERPreventa.toLocaleString("en", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </strong>
                                    </p>
                                    : null
                                }
                                {parseFloat(this.state.IGVPreventa) > 0 ?
                                    <p>
                                        IGV{" "}
                                        <strong>
                                            {this.state.IGVPreventa.toLocaleString("en", {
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
                                        ISC{" "}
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
                                    onClick={() => this.handleGenerarPreventa(this.state.IdPreventa)}
                                >
                                    Generar
                                </button>
                                {   /****SI EXISTE LOCATION.FROM, REGRESA NULL** */
                                    this.props.location.from ? null :
                                        /**Y SI NO EXISTE, REGRESA EL BOTON** */
                                        <button
                                            className="cancelar__boton btn btn-danger ml-1"
                                            onClick={this.handleOnDeletePreventa(
                                                this.state.detallePreventa.detalleItem,
                                                this.state.IdPreventa
                                            )}
                                        >
                                            Cancelar
                                        </button>
                                }

                            </div>
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}

export default PreVentaEdit
