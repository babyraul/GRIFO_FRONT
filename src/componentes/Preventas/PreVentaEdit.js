import React from "react";
import "react-moment";
import _ from 'lodash';
import '../styles/PreVenta.css';
import ModalCliente from '../clientes/ClienteModal';
import Modal from "../../componentes/Modal.js";
import ClienteNuevo from '../clientes/ClientesNuevo';
import BuscarClientePorDoc from './BuscarClientePorDoc'
import {
    notificationBoletaVarios,
    notificationCantidadNegativa,
    notificationClienteNoExiste,
    notificationConfigBoletaRUC,
    notificationDescuentoGratuito,
    notificationDescuentoMayorTotal,
    notificationFacturaRUC,
    notificationNoHayProducto,
    notificationPrecioCosto,
    notificationPrecioMenorAICBPER,
    notificationPreventaVacia,
    notificationProdValeInDetalle,
    notificationStock0,
    notificationStockSinComprobante
} from './PreVentaNotify'
import {
    FindPrecioEspecial,
    FindPrecioFamiliar,
    FindPrecioMenor,
    FindPrecioPorMayor,
    GetPrecioCosto, getPrecioPorMayor
} from './PreciosPreventa'
import swal from "sweetalert";
import PreventaAlmacenes from "./PreventaAlmacenes"
import {BOLETA, TIPO_STOCK, ESTADO_PREVENTA, FACTURA, ICBPER, RUC, TRIBUTO, VALE, NUMBER_KEYS} from "../../Global.js";
import PreventaModalDescuentos from "./PreventaModalDescuentos.js";
import {calcularVenta, setPreciosYDescuento, setValorUnitario} from "../../helpers/calcularVenta.js";
import ModalBuscarCliente from "./ModalBuscarCliente.js";
import ListaProductosPreventa from "./ListaProductosPreventa";
import DetallesProductoPreventa from "./DetallesProductoPreventa";
import $ from "jquery";
import Noty from "noty";

class PreVentaEdit extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            inputName: "",
            inputTeclado: {},
            item: {},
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
            ItemDescuento: "",
            detalles: [],
            searchDisabled: false,
            load: false,
        }
        this.getProductos = this.getProductos.bind(this);
        this.handleChange = this.handleChange.bind(this);
        this.DocChange = this.DocChange.bind(this)
        this.GenerarPreVenta = this.GenerarPreVenta.bind(this)
        this.handleTipoComprobante = this.handleTipoComprobante.bind(this)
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
        this.onSecretKeyPress = this.onSecretKeyPress.bind(this);
        this.onBlurInputPrecio = this.onBlurInputPrecio.bind(this);
        this.onBlurCantidad = this.onBlurCantidad.bind(this);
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
                                this.getConfigVendeConStock()
                                this.getAlmacenes()
                                this.getConfigVendeConListaPrecios();
                            })
                    })
            })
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
            this.setState({
                loading: false,
            });
            this.MostrarListaDetalle(data.respuesta)
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    MostrarListaDetalle = async (detalles) => {
        let detsProd = detalles.map(dp => ({
            ...dp,
            mensaje: "",
            IdTipoStock: dp.IdTipoStock,
            IdPrecioPlantilla: dp.IdPrecioPlantilla,
            Simbolo: dp.Simbolo,
            Tributos: JSON.parse(dp.Tributos),
            TasaISC: dp.TasaISC,
            PrecioEspecial: FindPrecioEspecial([], dp),
            PrecioFamiliar: FindPrecioFamiliar([], dp),
            PrecioCosto: GetPrecioCosto([], dp),
            PrecioMenor: FindPrecioMenor([], dp),
            checked: dp.Gratuito === 1,
            IdUnidad: dp.IdUnidad
        }))
        this.setState({detalles: detsProd})
        this.montoTotalDetalle(detsProd)
    }

    montoTotalDetalle = async (items) => {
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
        const ventaCalculada = calcularVenta(Preventa)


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
        });
    }

    async ActualizarPreventaMontoInDB() {
        try {
            await fetch(`/api/preVentas/PreventaUpdateMonto/${this.state.IdPreventa}`, {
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
            this.setState({error: error});
        }
    }

    getProductos = async (idTipoStock = TIPO_STOCK.CON_COMPROBANTE, query = '') => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/preVentas/?search=${query}&idTipoStock=${idTipoStock}`);
            const productos = await response.json();
            this.setState({
                loading: false,
                dataProductos: productos,
            });
            await this.TributosInProductos(this.state.dataProductos.productos)
        } catch (error) {
            this.setState({loading: false, error: error});
            console.log("getProductos error: ", error)
        }
    }

    TraerClientePorDoc = async (DNI) => {
        try {
            await fetch(`/api/preVentas/traerCliente/${DNI}`)
                .then(res => res.json())
                .then(data => {
                    this.setState({
                        dataCliente: data[0] ? data[0] : 0,
                        IdCliente: data[0] ? data[0].IdCliente : 0,
                        StockPorCliente: []
                    });
                    if (data[0]) {
                        this.ActualizarPreventaClienteInDB(data[0].IdCliente)
                    }
                });
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    ActualizarPreventaClienteInDB = async (IdCliente) => {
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
        if (IdTipoDocumentoSunat !== FACTURA) {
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
            if (this.state.RUSS === "Inactivo") {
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
        this.handleCloseBuscar()
        this.setState({
            Documento: cliente.NroTipoDocumento
        })
        this.TraerClientePorDoc(cliente.NroTipoDocumento)
            .then(() => {
                if (this.state.RUSS === "Inactivo") {

                    if (this.state.IdTipoDocumentoSunat !== VALE) {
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

                }
            })
    }

    handleCloseBuscar = () => {
        this.setState({
            statusModalSearchCliente: false
        })
    }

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
        if (this.state.IdTipoDocumentoSunat === VALE) {
            this.setState({[name]: 2, checkfiltroTipoStock: checked})
            if (checked)
                this.getProductos(TIPO_STOCK.CON_COMPROBANTE, this.state.buscar)
            else
                this.getProductos(TIPO_STOCK.SIN_COMPROBANTE, this.state.buscar)
        } else {
            this.setState({[name]: 1})
            notificationStockSinComprobante()
        }
    }

    onChangeCheckBoxGratuito = async (e, item) => {
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        let detsVenta = [...this.state.detalles];
        let key = detsVenta.indexOf(item);

        const {checked} = e.target;
        item.checked = checked
        item.Gratuito = checked ? 1 : 0

        if (checked) {
            await this.getAfectacionIdGratuita(item, detsVenta, key)
        } else {
            const itemInicial = this.state.dataProductos.productos.find(findItem => {
                return (findItem.IdPresentacion === item.IdPresentacion)
            })

            item.IdAfectacionIgv = itemInicial.IdAfectacionIgv
            detsVenta[key] = item;
            this.setState({detalles: detsVenta})

            await this.ActualizarDetallePreventa(item)
        }
        await this.montoTotalDetalle(detsVenta)
        await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle

        this.getProductos(tipoStock, this.state.buscar);
        this.setState({load: false});
    }

    getAfectacionIdGratuita = async (item, detsVenta, key) => {
        this.setState({error: null});
        try {
            const response = await fetch(`/api/preVentas/getIdAfectacionIgvByGrupoIgv/${item.IdGrupoClasificacionIgv}`);
            const IdAfectacionIgv = await response.json();

            item.Descuento = 0
            item.IdAfectacionIgv = IdAfectacionIgv.IdAfectacionIgv.IdAfectacionIgv
            detsVenta[key] = item;
            this.setState({detalles: detsVenta})

            await this.ActualizarDetallePreventa(item)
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
        // const Stock = this.StockDisponible(item)
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        $("#InputBuscarProd").focus();

        const Stock = item.stock;
        let detalles = [...this.state.detalles];

        if (Stock >= 1 || this.state.VenderConStock === 1) {
            let itemFounded = detalles.find(i => (i.IdPresentacion === item.IdPresentacion));
            if (itemFounded) {
                itemFounded.Cantidad++
                FindPrecioPorMayor([], itemFounded)
                itemFounded.Total = itemFounded.Cantidad * itemFounded.PrecioVenta
                this.setState({detalles: detalles})

                await this.montoTotalDetalle(detalles)
                await this.ActualizarPreventaMontoInDB();
                await this.ActualizarDetallePreventa(itemFounded)
                await this.ActualizarStockComprometidoPreventa(item, 1)

            } else {

                let detsProd = detalles.map(dp => ({
                    ...dp,
                    Cantidad: dp.Cantidad,
                    PrecioVenta: dp.PrecioVenta,
                    Total: dp.Total,
                    mensaje: dp.mensaje || "",
                    IdDetallePreventa: dp.IdDetallePreventa,
                    Tributos: dp.Tributos,
                    PrecioEspecial: FindPrecioEspecial([], dp),
                    PrecioFamiliar: FindPrecioFamiliar([], dp),
                    PrecioCosto: GetPrecioCosto([], dp),
                    PrecioMenor: FindPrecioMenor([], dp),
                    precioMayor: getPrecioPorMayor([], dp),
                    checked: _.isNumber(dp.checked) ? dp.checked : 0,
                }))
                detsProd.push({
                    ...item,
                    Cantidad: 1,
                    PrecioVenta: item.Precio,
                    Total: item.Precio,
                    mensaje: "",
                    IdDetallePreventa: "",
                    Tributos: item.Tributos,
                    PrecioEspecial: FindPrecioEspecial([], item),
                    PrecioFamiliar: FindPrecioFamiliar([], item),
                    PrecioCosto: GetPrecioCosto([], item),
                    PrecioMenor: FindPrecioMenor([], item),
                    precioMayor: getPrecioPorMayor([], item),
                    checked: _.isNumber(item.checked) ? item.checked : 0,
                })
                this.setState({detalles: detsProd})

                await this.montoTotalDetalle(detsProd)
                await this.ActualizarPreventaMontoInDB();
                await this.AddDetallePreVenta(detsProd[detsProd.length - 1])
            }
            this.getProductos(tipoStock, this.state.buscar)
        } else {
            notificationStock0(item)
        }

        this.setState({load: false});
    }

    async RemoveProductoInList(item) {
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        let detsVenta = [...this.state.detalles];
        detsVenta.splice(detsVenta.indexOf(item), 1)
        this.setState({detalles: detsVenta})

        await this.montoTotalDetalle(detsVenta)
        await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
        await this.RemoveDetallePreVenta(item)
        await this.ActualizarStockComprometidoPreventa(item, 0 - item.Cantidad)

        this.getProductos(tipoStock, this.state.buscar);
        this.setState({load: false});
    }

    async AgregarCantidadDet(item) {
        // const Stock = this.StockDisponible(item)
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        const Stock = item.stock
        if (Stock >= 1 || this.state.VenderConStock === 1) {
            const listaItems = [...this.state.detalles]
            const key = listaItems.indexOf(item)

            listaItems[key].Cantidad++

            listaItems[key].Total = listaItems[key].Cantidad * listaItems[key].PrecioVenta
            this.setState({detalles: listaItems})

            await this.montoTotalDetalle(listaItems)
            await this.ActualizarPreventaMontoInDB();
            await this.ActualizarDetallePreventa(item)
            await this.ActualizarStockComprometidoPreventa(item, 1)

            this.getProductos(tipoStock, this.state.buscar);
        } else {
            notificationStock0(item)
        }
        this.setState({load: false});
    }

    async RestarCantidadDet(item) {
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        const listaItems = [...this.state.detalles]
        const key = listaItems.indexOf(item)

        if (listaItems[key].Cantidad > 1) {
            listaItems[key].Cantidad--

            listaItems[key].Total = listaItems[key].Cantidad * listaItems[key].PrecioVenta
            this.setState({detalles: listaItems})

            await this.montoTotalDetalle(listaItems)
            await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
            await this.ActualizarDetallePreventa(item)
            await this.ActualizarStockComprometidoPreventa(item, -1)

            this.getProductos(tipoStock, this.state.buscar);
        }

        this.setState({load: false});
    }

    ActualizarStockComprometidoPreventa = async (item, variacionStock) => {
        try {
            await fetch(`/api/preVentas/editStockCompromPreV/${item.IdStock}`, {
                method: "PUT",
                body: JSON.stringify({
                    variacionStock: variacionStock * item.TipoCambio * -1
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

    PrecioChange = async (e, item) => {
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        const listaItems = [...this.state.detalles];
        const key = listaItems.indexOf(item)
        let newItem = listaItems[key];
        const precioSelected = e.nativeEvent.target[e.nativeEvent.target.selectedIndex].text
        const precio = item.precios.find(p => p.NombrePrecio.includes(precioSelected));

        newItem.Precio = precio ? precio.Precio : 0
        newItem.PrecioVenta = precio ? precio.Precio : 0
        newItem.ValorUnitario = precio ? precio.ValorUnitario : 0;
        newItem.Total = newItem.PrecioVenta * listaItems[key].Cantidad
        newItem.PrecioReferencial = parseFloat(newItem.PrecioVenta)

        listaItems[key] = newItem;

        this.setState({
            detalles: listaItems
        })

        await this.montoTotalDetalle(listaItems)
        await this.ActualizarPreventaMontoInDB();
        await this.ActualizarDetallePreventa(listaItems[key])

        this.getProductos(tipoStock, this.state.buscar);
        this.setState({load: false});
    }

    FindPrecioCosto = async item => {
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        let detsVenta = [...this.state.detalles];
        let indexItem = detsVenta.indexOf(item);

        if (item.PrecioVenta < item.PrecioCosto) {
            item.mensaje = `PRECIO INGRESADO ${item.PrecioVenta} ES MENOR AL PRECIO DE COSTO DEL PRODUCTO ${item.PrecioCosto}`
            item.PrecioVenta = Math.round(item.PrecioCosto * 100) / 100
            item.Total = item.PrecioVenta * item.Cantidad - item.Descuento

            notificationPrecioCosto(item)
            item.mensaje = ""

            if (item.Tributos.includes(TRIBUTO.ICBPER)) {
                if (item.PrecioVenta >= ICBPER) {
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

                    item.ValorUnitario = setValorUnitario(itemcalculo)

                    if (item.mensaje === "") {
                        item.Total = item.PrecioVenta * item.Cantidad - item.Descuento

                        detsVenta[indexItem] = item;
                        this.setState({detalles: detsVenta})

                        await this.montoTotalDetalle(detsVenta)
                        await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
                    }
                    await this.ActualizarDetallePreventa(item)
                    this.getProductos(tipoStock, this.state.buscar);
                } else {
                    notificationPrecioMenorAICBPER()
                }

            } else {
                if (item.PrecioVenta >= 0) {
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

                    item.ValorUnitario = setValorUnitario(itemcalculo)

                    if (item.mensaje === "") {
                        item.Total = item.PrecioVenta * item.Cantidad - item.Descuento

                        detsVenta[indexItem] = item;

                        await this.montoTotalDetalle(detsVenta)
                        await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
                    }
                    await this.ActualizarDetallePreventa(item)

                    this.getProductos(tipoStock, this.state.buscar);
                } else {
                    item.PrecioVenta = parseFloat(item.PrecioVenta * -1)
                }
            }
        } else {
            item.mensaje = ""
        }

        this.setState({load: false});
    }

    InputCantidadDetalleChange = async (event, item) => {
        // const Stock = this.StockDisponible(item)
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        const Stock = item.stock;
        const listaItems = [...this.state.detalles]
        const key = listaItems.indexOf(item)
        let variacionStock;
        const {value} = event.target;

        if (listaItems[key].IdUnidad === 58 || listaItems[key].IdUnidad === 59) {
            variacionStock = Math.floor(value) - listaItems[key].Cantidad
        } else {
            variacionStock = value - listaItems[key].Cantidad
        }

        if (value > -0.1) {
            if (Stock > variacionStock || this.state.VenderConStock === 1) {
                if (listaItems[key].Descuento <= (value * listaItems[key].PrecioVenta - listaItems[key].Descuento)) {
                    if (listaItems[key].IdUnidad === 58 || listaItems[key].IdUnidad === 59) {
                        listaItems[key].Cantidad = Math.floor(value)
                    } else {
                        listaItems[key].Cantidad = value
                    }

                    let precioMayor = listaItems[key].precios.find(p => p.NombrePrecio === "Precio Por Mayor");

                    if (value >= precioMayor.CantidadPrecio && precioMayor.Precio > 0) {
                        listaItems[key].PrecioVenta = precioMayor.Precio
                    }

                    listaItems[key].Total = listaItems[key].Cantidad * listaItems[key].PrecioVenta - listaItems[key].Descuento

                    this.setState({detalles: listaItems})

                    this.getProductos(tipoStock, this.state.buscar);
                } else {
                    notificationDescuentoMayorTotal()
                }
            } else {
                notificationStock0(item)
            }
        } else {
            notificationCantidadNegativa()
        }

        this.setState({load: false});
    };

    async onBlurInputPrecio(e, item) {
        const {value} = e.target;
        if (value < item.PrecioCosto) {
            new Noty({
                type: "warning",
                theme: "bootstrap-v4",
                layout: "topCenter",
                text: `El precio ingresado es menor al precio de costo`,
                timeout: 1500
            }).show()
            const tmpEvent = {target: {value: item.Precio}}
            await this.InputPrecioVentaChange(tmpEvent, item);
        }
    }

    InputPrecioVentaChange = async (event, item) => {
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;
        this.setState({load: true});

        const listaItems = [...this.state.detalles]
        const key = listaItems.indexOf(item)

        const {value} = event.target;

        if (value < listaItems[key].PrecioCosto) {
            item.mensaje = `PRECIO INGRESADO ${item.PrecioVenta} ES MENOR AL PRECIO DE COSTO DEL PRODUCTO ${item.PrecioCosto}`
            notificationPrecioCosto(item)
        } else {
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

                    listaItems[key].ValorUnitario = setValorUnitario(itemcalculo)

                    if (item.mensaje === "") {
                        listaItems[key].Total = value * listaItems[key].Cantidad - listaItems[key].Descuento

                        this.setState({detalles: listaItems})
                        await this.montoTotalDetalle(listaItems)
                        await this.ActualizarPreventaMontoInDB();
                    }

                    await this.ActualizarDetallePreventa(listaItems[key])

                    this.getProductos(tipoStock, this.state.buscar);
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

                    listaItems[key].ValorUnitario = setValorUnitario(itemcalculo)

                    if (item.mensaje === "") {
                        listaItems[key].Total = value * listaItems[key].Cantidad - listaItems[key].Descuento

                        this.setState({detalles: listaItems})
                        await this.montoTotalDetalle(listaItems)
                        await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
                    }

                    await this.ActualizarDetallePreventa(listaItems[key])

                    this.getProductos(tipoStock, this.state.buscar);
                } else {
                    listaItems[key].PrecioVenta = parseFloat(value * -1)
                    this.setState({detalles: listaItems})
                }
            }
        }

        this.setState({load: false});
    }

    DescuentoChange = async (event, item) => {
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        const listaItems = [...this.state.detalles]
        const key = listaItems.indexOf(item)
        const {value} = event.target;
        const variacionDescuento = value - listaItems[key].Descuento

        if (listaItems[key].Gratuito === 0) {
            if (value < 0 || value === "") {
                listaItems[key].Descuento = 0
                listaItems[key].Total = listaItems[key].PrecioVenta * listaItems[key].Cantidad - listaItems[key].Descuento
                this.setState({detalles: listaItems})
                await this.montoTotalDetalle(listaItems)
                await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
                await this.ActualizarDetallePreventa(listaItems[key])

                this.getProductos(tipoStock, this.state.buscar);
            } else {
                if (variacionDescuento <= listaItems[key].Total) {
                    listaItems[key].Descuento = value
                    listaItems[key].Total = listaItems[key].PrecioVenta * listaItems[key].Cantidad - value
                    this.setState({detalles: listaItems})
                    await this.montoTotalDetalle(listaItems)
                    await this.ActualizarDetallePreventa(listaItems[key])

                    this.getProductos(tipoStock, this.state.buscar);
                } else {
                    notificationDescuentoMayorTotal()
                }
            }
        } else {
            notificationDescuentoGratuito()
        }

        this.setState({load: false});
    }

    AddDetallePreVenta = async (item) => {
        this.setState({error: null});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;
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
                .then(() => this.setState({buscar: ""}))
                .then(async () => await this.ActualizarStockComprometidoPreventa(item, 1))
                .catch(err => console.log(err));
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }


    }

    RemoveDetallePreVenta = async item => {
        this.setState({error: null});
        try {
            await fetch(`/api/preVentas/deleteDetPreVenta/${item.IdDetallePreventa}`, {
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
                .then(() => this.setState({buscar: ""}))
                .catch(err => {
                    console.log(err);
                })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    async handleGenerarPreventa(IdPreventa) {
        let tieneProductosNoFacturables = this.tieneProductosNoFacturables(this.state.detalles);
        let tieneDetallesConCantidadCero = this.tieneDetallesConCantidadCero(this.state.detalles);
        let tipoDoc = this.state.IdTipoDocumentoSunat;
        if (tipoDoc > 1 && tieneProductosNoFacturables) {
            swal({
                title: "Alerta de venta",
                text: "Revise sus productos",
                icon: "warning",
                buttons: "Ok"
            });
        } else if (tieneDetallesConCantidadCero) {
            swal({
                title: "Alerta de venta",
                text: "Tiene ventas con cantidad 0",
                icon: "warning",
                buttons: "Ok"
            });
        } else
            await this.continueSell(IdPreventa);
    }

    tieneDetallesConCantidadCero(dets) {
        return dets.filter(d => Number(d.Cantidad) === 0 || Number(d.Total) === 0).length;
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
        if (this.state.detalles.length === 0) {
            notificationPreventaVacia()
        } else {
            if (this.state.IdCliente !== 0) {
                if (this.state.dataCliente.NroTipoDocumento === "99999999"
                    && this.state.IdTipoDocumentoSunat === BOLETA && this.state.totalMonto >= 700) {
                    notificationBoletaVarios()
                } else {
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

    async handleEnterKeyUp(e) {
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;
        if (e.key === "Enter") {
            this.setState({searchDisabled: true})
            await this.getProductos(tipoStock, this.state.buscar);
            this.setState({searchDisabled: false})
            const productos = this.state.dataProductos.productos;
            if (productos.length === 1) {
                this.AddProductoInList(productos[0])
                this.setState({
                    buscar: "",
                    searchDisabled: false
                })
            } else {
                this.setState({
                    buscar: "",
                    searchDisabled: false
                })
                notificationNoHayProducto()
            }
            this.getProductos(tipoStock, this.state.buscar);
        } else {
            this.getProductos(tipoStock, this.state.buscar);
        }
    }

    onSecretKeyPress(event, detItem) {
        if (event.ctrlKey && event.shiftKey && event.which === NUMBER_KEYS.THREE_NUMBER_KEY)
            this.PrecioChange(detItem, detItem.precioMayor.Precio, "Mayor")
    }

    async onBlurCantidad(e, item) {

        let variacionStock;
        const {value} = e.target;

        if (item.IdUnidad === 58 || item.IdUnidad === 59) {
            variacionStock = Math.floor(value) - item.Cantidad
        } else {
            variacionStock = value - item.Cantidad
        }

        await this.montoTotalDetalle(this.state.detalles)
        await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle

        await this.ActualizarDetallePreventa(item)
        await this.ActualizarStockComprometidoPreventa(item, variacionStock)
    }

    render() {
        const productos = this.state.dataProductos.productos;

        if (this.state.error)
            return `Error: ${this.state.error.message}!!`;

        return (
            <React.Fragment>
                <div className="preventa__container">
                    <div className="preventa">

                        <div className="encabezado">
                            <div className="preventa__tipo--comprobante">
                                {this.getBotonTipoComprobante(FACTURA, "Factura")}
                                {this.getBotonTipoComprobante(BOLETA, "Boleta")}
                                {this.getBotonTipoComprobante(VALE, "Vale")}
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

                            <div className="PreVBuscarProducto">

                                <input
                                    id="InputBuscarProd"
                                    type="text"
                                    placeholder="Buscar Producto"
                                    className="input__linea mr-2"
                                    onKeyUp={this.handleEnterKeyUp}
                                    disabled={this.state.searchDisabled}
                                    value={this.state.buscar}
                                    onChange={this.handleChange}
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
                                <div className="preventa__tipo--comprobante">
                                    {this.BotonTipoLista(1, `General${this.state.loading ? " - cargando" : ""}`)}
                                </div>

                                <ListaProductosPreventa
                                    load={this.state.load}
                                    productos={productos}
                                    AddProductoInList={this.AddProductoInList}
                                    checkedTipoStock={this.state.checkfiltroTipoStock}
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

                            <DetallesProductoPreventa
                                load={this.state.load}
                                conStockChecked={this.state.checkfiltroTipoStock}
                                detalles={this.state.detalles}
                                onSecretKeyPress={this.onSecretKeyPress}
                                venderConListaPrecios={this.state.venderConListaPrecios}
                                PrecioChange={this.PrecioChange}
                                InputCantidadDetalleChange={this.InputCantidadDetalleChange}
                                InputPrecioVentaChange={this.InputPrecioVentaChange}
                                RestarCantidadDet={this.RestarCantidadDet}
                                AgregarCantidadDet={this.AgregarCantidadDet}
                                RemoveProductoInList={this.RemoveProductoInList}
                                handleOpenModalDescuento={this.handleOpenModalDescuento}
                                setActiveInput={this.setActiveInput}
                                FindPrecioCosto={this.FindPrecioCosto}
                                onBlurInputPrecio={this.onBlurInputPrecio}
                                onBlurInputCantidad={this.onBlurCantidad}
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
                            {
                                this.props.location.from ? null :
                                    <button
                                        className="cancelar__boton btn btn-danger ml-1"
                                        onClick={this.handleOnDeletePreventa(
                                            this.state.detalles,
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

export default PreVentaEdit
