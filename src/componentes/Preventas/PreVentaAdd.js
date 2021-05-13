import React from "react";
import "react-moment";
import _ from 'lodash';
import '../styles/PreVenta.css';
import ModalCliente from '../clientes/ClienteModal';
import Modal from "../../componentes/Modal.js";
import ClienteNuevo from '../clientes/ClientesNuevo';
import $ from 'jquery';
import {
    calcularTotales, decimalAdjust,
    ICBPER,
    IGV,
    NUMBER_KEYS,
    TIPO_STOCK,
    TRIBUTO
} from '../../Global'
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
    FindPrecioFamiliar, FindPrecioMenor,
    FindPrecioPorMayor,
    GetPrecioCosto, getPrecioPorMayor
} from './PreciosPreventa'
import swal from "sweetalert";
import PreventaAlmacenes from "./PreventaAlmacenes"
import {BOLETA, FACTURA, RUC, VALE} from "../../Global.js";
import PreventaModalDescuentos from "./PreventaModalDescuentos.js";
import {
    calcularVenta,
    extractTwoDecimalsForNumber,
    setPreciosYDescuento,
    setValorUnitario
} from "../../helpers/calcularVenta.js";
import ModalBuscarCliente from "./ModalBuscarCliente.js";
import ListaProductosPreventa from "./ListaProductosPreventa";
import DetallesProductoPreventa from "./DetallesProductoPreventa";
import Noty from "noty";

class PreVentaAdd extends React.Component {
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
            Estado: "GENERANDO",
            dataProductos: {
                productos: []
            },
            Documento: "99999999",
            filtroTipoStock: 1,
            checkfiltroTipoStock: true,
            dataDetalle: {
                item: []
            },
            detallePreventa: {
                detalleItem: []
            },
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
            newPreventaId: "",
            IdAlmacen: null,
            almacenes: {
                resuts: []
            },
            Codigo: null,
            IdMoneda: 1,
            TipoCambio: 1,
            TasaIGV: IGV,
            TasaICBPER: ICBPER,
            Descuento: 0,
            Total: 1,
            IdModalidadPago: 1,
            IdTipoDocumentoSunat: 4,
            Alias: "",
            VenderConStock: "",
            BoletaRuc: "",
            venderConListaPrecios: "",
            RUSS: "",
            StockMasVendidos: [],
            StockPorCliente: [],
            statusModal: false,
            tipoLista: 1,
            statusModalDescuento: false,
            statusModalSearchCliente: false,
            ItemDescuento: "",
            IdTurno: null,
            detalles: [],
            searchDisabled: false,
            load: false,
            redondeo: 0,

        }
        this.getProductos = this.getProductos.bind(this);
        this.handleChange = this.handleChange.bind(this);
        this.DocChange = this.DocChange.bind(this)
        this.NewPreVenta = this.NewPreVenta.bind(this)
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
        this.verificarTurno = this.verificarTurno.bind(this);
        this.handleEnterKeyUp = this.handleEnterKeyUp.bind(this);
        this.onSecretKeyPress = this.onSecretKeyPress.bind(this);
        this.onBlurInputPrecio = this.onBlurInputPrecio.bind(this);
        this.onBlurCantidad = this.onBlurCantidad.bind(this);
    }

    async componentDidMount() {
        await this.verificarTurno();
        this.getRUSS();
        this.getAlmacenes()
            .then(() => {
                this.getProductos();
            })

        this.getConfigVendeConStock();
        this.getConfigBoletasRuc();
        this.getConfigVendeConListaPrecios();

        await Promise.all([
            await this.TraerClientePorDoc(this.state.Documento),
        ]).then(() => this.NewPreVenta())
    };

    verificarTurno = async () => {
        this.setState({error: null});
        try {
            const response = await fetch(`/api/cajas/verificar/Turno`);
            const data = await response.json();
            this.setState({
                loading: false,
                IdTurno: data.Turno ? data.Turno[0][0].IdTurnoCaja : null,
            });
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    };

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
        if (IdTipoDocumentoSunat !== 2) {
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
    }

    handleCloseBuscar = () => {
        this.setState({
            statusModalSearchCliente: false
        })
    }

    getConfigVendeConStock = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/preVentas/getConfEmpresa/${9}`);
            const data = await response.json();
            this.setState({VenderConStock: data[0].Estado})
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    getConfigBoletasRuc = async () => {
        this.setState({loading: true, error: null});
        try {
            /************* 45 = CONFIG. PERMITIR VENDER BOLETA CON RUC ************* */
            const response = await fetch(`/api/preVentas/getConfEmpresa/${45}`);
            const data = await response.json();
            this.setState({BoletaRuc: data[0].Estado})
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    getConfigVendeConListaPrecios = async () => {
        this.setState({loading: true, error: null});
        try {
            /************* 2 = CONFIG. PERMITE VER LA LISTA DE PRECIOS EN EL DETALLE (HOVER) ************* */
            const response = await fetch(`/api/preVentas/getConfEmpresa/${2}`);
            const data = await response.json();

            this.setState({venderConListaPrecios: data[0].Estado})
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    getRUSS = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/preVentas/getEmpresaByUser`);
            const data = await response.json();
            this.setState({RUSS: data[0].EsRuss})
        } catch (error) {
            this.setState({loading: false, error: error});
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

    TributosInProductos = async (prods) => {
        let productos = [...prods];
        for (let i = 0; i < productos.length; i++) {
            productos[i].Tributos = JSON.parse(productos[i].Tributos)
            const itemCalculado = setPreciosYDescuento(productos[i])
            productos[i].Precio = itemCalculado.PrecioVenta
            productos[i].Gratuito = parseInt(productos[i].Gratuito)
        }
        this.setState({dataProductos: {productos: productos}})
    }

    handleChange(e) {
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
        let prodVale = this.state.detallePreventa.detalleItem.filter((detalle) => {
            return (
                detalle.IdTipoStock === 2
            )
        })
        switch (IdTipoDocumentoSunat) {
            case 2:
                if (prodVale.length > 0) {
                    notificationProdValeInDetalle()
                } else {
                    if (this.state.Documento.length === 11 && this.state.IdCliente !== 0) {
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
    };

    onChangeCheckBoxGratuito = async (e, item) => {
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        let detsVenta = [...this.state.detalles];
        let key = detsVenta.indexOf(item);

        const {checked} = e.target;
        item.checked = checked
        item.Gratuito = checked ? 1 : 0
        item.oldIdAfectacionIgv = item.IdAfectacionIgv;

        if (checked) {
            await this.getAfectacionIdGratuita(item, detsVenta, key)
        } else {
            item.IdAfectacionIgv = item.oldIdAfectacionIgv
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
        this.setState({loading: true, error: null});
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

    DocChange = (e) => {

        this.setState({
            Documento: e.target.value
        }, () => {
            if (this.state.Documento.length === 8 ||
                this.state.Documento.length === 11 ||
                this.state.Documento.length === 9) {
                this.TraerClientePorDoc(this.state.Documento)
                if (this.state.Documento.length === 8 || this.state.Documento.length === 9) {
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

    AddProductoInList = async (item) => {
        this.setState({load: true});
        let estadoVenta = await this.estadoVenta(this.state.newPreventaId);
        if (estadoVenta === "CANCELADA")
            this.generarOtraVenta(this.state.newPreventaId);
        else
            await this.addProdInList(item);
        this.setState({load: false});
    }

    async addProdInList(item) {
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
                await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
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
            await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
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

    TraerClientePorDoc = async (DNI) => {
        try {
            await fetch(`/api/preVentas/traerCliente/${DNI}`)
                .then(res => res.json())
                .then(data => {

                    this.setState({
                        loading: false,
                        dataCliente: data[0] ? data[0] : 0,
                        IdCliente: data[0] ? data[0].IdCliente : 0,
                        StockPorCliente: []
                    });
                    if (data[0]) {
                        if (this.state.RUSS === "Inactivo") {
                            if (this.state.IdTipoDocumentoSunat !== VALE) {
                                if (data[0].IdTipoDocumento === 1 || data[0].IdTipoDocumento === 7) {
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
                    }
                });

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    InputCantidadDetalleChange = async (event, item) => {
        // const Stock = this.StockDisponible(item)
        const Stock = item.stock;
        const listaItems = [...this.state.detalles]
        const key = listaItems.indexOf(item)
        const {value} = event.target;

        let variacionStock;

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
                    this.setState({detalles: listaItems});
                    await this.montoTotalDetalle(listaItems);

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

    ActualizarDetallePreventa = async (item) => {
        try {
            await fetch(`/api/preVentas/editDet/${item.IdDetallePreventa}`, {
                method: "PUT",
                body: JSON.stringify({
                    IdPreventa: this.state.newPreventaId,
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
            })
                .then(res => res.json())
                .then(() => this.setState({buscar: ""}))
                .catch(err => {
                    this.setState({
                        error: err,
                    });
                })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    ActualizarStockComprometidoPreventa = async (item, variacionStock, setAll = false) => {
        const idStock = item.IdTipoStock === TIPO_STOCK.CON_COMPROBANTE ?
            item.stocks.find(i => i.IdTipoStock === TIPO_STOCK.CON_COMPROBANTE_PREVENTA).IdStock :
            item.stocks.find(i => i.IdTipoStock === TIPO_STOCK.SIN_COMPROBANTE_PREVENTA).IdStock;

        try {
            await fetch(`/api/preVentas/editStockCompromPreV/${idStock}?idPreventa=${this.state.newPreventaId}&${setAll ? "setAll=1" : ""}`, {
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

    PrecioChange = (e, item) => {
        this.findPrecioUnitario(item, e.target.value, e.nativeEvent.target[e.nativeEvent.target.selectedIndex].text)
    }

    async findPrecioUnitario(item, value, precioSelectedText) {
        this.setState({load: true});
        let estadoVenta = await this.estadoVenta(this.state.newPreventaId);
        if (estadoVenta === "CANCELADA")
            this.generarOtraVenta(this.state.newPreventaId);
        else
            this.selectPrecioChange(item, value, precioSelectedText)
        this.setState({load: false});
    }

    async selectPrecioChange(item, value, precioSelectedText) {
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        let listaItems = [...this.state.detalles]
        const key = listaItems.indexOf(item)
        let newItem = listaItems[key];

        const precio = item.precios.find(p => p.NombrePrecio.includes(precioSelectedText));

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
        await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
        await this.ActualizarDetallePreventa(listaItems[key])

        this.getProductos(tipoStock, this.state.buscar);
    }

    InputPrecioVentaChange = async (event, item) => {
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;
        this.setState({load: true});

        const listaItems = [...this.state.detalles]
        const key = listaItems.indexOf(item)

        const {value} = event.target;

        listaItems[key].precioAnterior = listaItems[key].PrecioVenta

        if (listaItems[key].Tributos.includes(TRIBUTO.ICBPER)) {
            if (value >= ICBPER) {
                listaItems[key].PrecioVenta = value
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
                    listaItems[key].Total = listaItems[key].PrecioVenta * listaItems[key].Cantidad - listaItems[key].Descuento

                    this.setState({detalles: listaItems})
                    await this.montoTotalDetalle(listaItems)
                    await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
                }

                await this.ActualizarDetallePreventa(listaItems[key])

                this.getProductos(tipoStock, this.state.buscar);

            } else {
                notificationPrecioMenorAICBPER()
            }
        } else {
            if (value >= 0) {
                listaItems[key].PrecioVenta = value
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
                listaItems[key].PrecioVenta = value
                this.setState({detalles: listaItems})
            }
        }
        this.setState({load: false});
    }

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

    FindPrecioCosto = async item => {
        this.setState({load: true});
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;

        let detsVenta = [...this.state.detalles];
        let indexItem = detsVenta.indexOf(item);

        if (item.PrecioVenta < item.PrecioCosto) {
            item.mensaje = `PRECIO INGRESADO ${item.PrecioVenta} ES MENOR AL PRECIO DE COSTO DEL PRODUCTO ${item.PrecioCosto}`
            item.PrecioVenta = item.Precio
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
                    await this.ActualizarDetallePreventa(item);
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
                        this.setState({detalles: detsVenta})
                        await this.montoTotalDetalle(detsVenta)
                        await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
                    }
                    await this.ActualizarDetallePreventa(item)

                    this.getProductos(tipoStock, this.state.buscar);
                } else {
                    item.PrecioVenta = item.PrecioVenta * -1
                }
            }
        } else {
            item.mensaje = ""
        }
        this.setState({load: false});
    }

    montoTotalDetalle = (items) => {
        const itemsTmp = [...items];

        const totales = calcularTotales(itemsTmp);

        this.setState({
            Gravado: decimalAdjust('floor', totales.gravados, -1),
            Inafecto: extractTwoDecimalsForNumber(totales.inafectos),
            Exonerado: extractTwoDecimalsForNumber(totales.exonerados),
            IGVPreventa: extractTwoDecimalsForNumber(totales.gravados * 0.18),
            Gratuitas: extractTwoDecimalsForNumber(totales.gratuitos),
            totalMonto: totales.totalRedondeado,
            ICBPERPreventa: extractTwoDecimalsForNumber(totales.icbper),
            redondeo: totales.redondeo
        })
    }

    async ActualizarPreventaMontoInDB() {
        try {
            await fetch(`/api/preVentas/PreventaUpdateMonto/${this.state.newPreventaId}`, {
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
                .catch(err => this.setState({loading: false, error: err}))
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    StockDisponible = producto => {
        const listaProducto = this.state.dataProductos.productos
        if (producto.IdTipoStock === 1) {

            const findStockComprometidoPreVentaCC = listaProducto.find(findItem => {
                return (findItem.IdProducto === producto.IdProducto &&
                    findItem.IdPresentacion === producto.IdPresentacion
                    && findItem.IdAlmacen === producto.IdAlmacen
                    && findItem.IdTipoStock === 3 && findItem.IdPrecioPlantilla === 2)
            })
            return (((producto.Stock / producto.TipoCambio) -
                (findStockComprometidoPreVentaCC.Stock / producto.TipoCambio)))
        } else {
            if (producto.IdTipoStock === 2) {
                const findStockComprometidoPreVentaSC = listaProducto.find(findItem => {
                    return (findItem.IdProducto === producto.IdProducto &&
                        findItem.IdPresentacion === producto.IdPresentacion
                        && findItem.IdAlmacen === producto.IdAlmacen
                        && findItem.IdTipoStock === 5 && findItem.IdPrecioPlantilla === 2)
                });
                /**ESTE IF ESTA PARA QUITAR UN VEZ TODOS TENGAN TIPOSTOCK=5 */
                if (findStockComprometidoPreVentaSC) {
                    return (((producto.Stock / producto.TipoCambio) -
                        (findStockComprometidoPreVentaSC.Stock / producto.TipoCambio)))
                } else {
                    return ((producto.Stock / producto.TipoCambio))
                }

            }
        }
    }

    NewPreVenta = async () => {
        this.setState({loading: true, error: null});
        let preventaId = window.localStorage.getItem('idPreventa')

        if (preventaId) {
            this.setState({
                newPreventaId: preventaId
            })
            try {
                const response = await fetch(`/api/gestionPreventas/detallepreventa/${preventaId}`);
                const data = await response.json();
                const dets = data.respuesta.map(dp => ({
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
                }));

                this.setState({
                    detalles: dets
                });

                await this.montoTotalDetalle(dets)
            } catch (error) {
                this.setState({loading: false, error: error});
            }
        } else {
            await this.createPreventa();
        }
    }

    async createPreventa() {
        try {
            await fetch("/api/preVentas/add", {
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
                    window.localStorage.setItem('idPreventa', data);
                    this.setState({
                        newPreventaId: data
                    })
                })
                .catch(err => this.setState({error: err}));
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
    }

    AddDetallePreVenta = async (item) => {
        try {
            await fetch("/api/preVentas/addDetalle", {
                method: "POST",
                body: JSON.stringify({
                    IdPreventa: this.state.newPreventaId,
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
                    item.IdDetallePreventa = data
                    let detsItem = [...this.state.detalles];
                    let index = detsItem.indexOf(detsItem);
                    detsItem[index] = item
                    this.setState({detalles: detsItem})
                })
                .then(() => this.setState({buscar: ""}))
                .then(async () => await this.ActualizarStockComprometidoPreventa(item, 1))
                .catch(err => this.setState({
                    loading: false,
                    error: err
                }));
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
    }

    RemoveDetallePreVenta = async item => {
        this.setState({loading: true, error: null});
        try {
            await fetch(`/api/preVentas/deleteDetPreVenta/${item.IdDetallePreventa}`, {
                method: "DELETE",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            });
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
    }

    async handleGenerarPreventa(IdPreventa) {
        let tieneProductosNoFacturables = this.tieneProductosNoFacturables(this.state.detalles);
        let tieneDetallesConCantidadCero = this.tieneDetallesConCantidadCero(this.state.detalles);
        let tipoDoc = this.state.IdTipoDocumentoSunat;
        let estadoVenta = await this.estadoVenta(IdPreventa);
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
        } else if (estadoVenta === "CANCELADA")
            await this.generarOtraVenta(IdPreventa);
        else
            await this.continueSell(IdPreventa);
    }


    async generarOtraVenta(IdPreventa) {
        const generarOtra = await swal({
            title: "Ooops!",
            text: "Al parecer se ha eliminado la preventa, ¿Desea generar una con los mismo datos?",
            icon: "warning",
            buttons: true,
            dangerMode: true,
            closeOnClickOutside: false
        });
        window.localStorage.clear();
        if (generarOtra)
            await this.clonePreventa(IdPreventa);
        else
            window.location.reload()
    }

    async clonePreventa(idPreventa) {
        this.setState({load: true});
        let res = await fetch(`/api/preVentas/clone-preventa/?idPreventa=${idPreventa}`);
        let json = await res.json();
        if (json.idPreventa)
            window.localStorage.setItem('idPreventa', json.idPreventa);
        window.location.reload();
    }

    async estadoVenta(idPreventa) {
        let res = await fetch(`/api/preVentas/status-preventa?idPreventa=${idPreventa}`);
        let json = await res.json();
        return json.Estado;
    }

    tieneDetallesConCantidadCero(dets) {
        return dets.filter(d => Number(d.Cantidad) === 0 || Number(d.Total) === 0).length;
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

    tieneProductosNoFacturables(dets) {
        for (let i = 0; i < dets.length; i++)
            if (!dets[i].EsFacturable)
                return true;
        return false;
    }

    GenerarPreVenta = async (IdPreventa) => {
        this.setState({loading: true, error: null});
        if (this.state.detalles.length === 0) {
            notificationPreventaVacia()
        } else {
            if (this.state.IdCliente !== 0) {
                if (this.state.dataCliente.NroTipoDocumento === "99999999"
                    && this.state.IdTipoDocumentoSunat === BOLETA && this.state.totalMonto >= 700) {
                    notificationBoletaVarios()
                } else {

                    try {
                        fetch(`/api/preVentas/GenerarPreVenta/${IdPreventa}`, {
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
                            .then(() => {
                                window.localStorage.clear();
                                if (this.state.IdTurno != null) {
                                    this.props.history.push(`/pagos/${IdPreventa}`)
                                } else {
                                    this.props.history.push(`/gestionpreventas`)
                                }
                            })
                            .catch(err => this.setState({
                                loading: false,
                                error: err
                            }))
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
            this.findPrecioUnitario(detItem, detItem.precioMayor.Precio, "Mayor")
    }

    async onBlurCantidad(e, item) {
        this.setState({load: true});
        const Stock = item.stock;
        const tipoStock = this.state.checkfiltroTipoStock ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;
        let variacionStock;
        const {value} = e.target;

        if (item.IdUnidad === 58 || item.IdUnidad === 59) {
            variacionStock = Math.floor(value)
        } else {
            variacionStock = value
        }

        if (value > -0.1 && (Stock > variacionStock || this.state.VenderConStock === 1)
            && (item.Descuento <= (value * item.PrecioVenta - item.Descuento))) {

            await this.ActualizarPreventaMontoInDB(); //dentro de monto total detalle
            await this.ActualizarDetallePreventa(item)
            await this.ActualizarStockComprometidoPreventa(item, Number(variacionStock), true)

            this.getProductos(tipoStock, this.state.buscar);
        }

        this.setState({load: false});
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
                                    type="text"
                                    id="InputBuscarProd"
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
                                    {this.BotonTipoLista(1, `General${this.state.loading && this.state.load ? " - cargando" : ""}`)}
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
                                load={this.state.load}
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
                                        {this.state.Gravado}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.Inafecto) > 0 ?
                                <p>
                                    Inafecto{" "}
                                    <strong>
                                        {this.state.Inafecto}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.Exonerado) > 0 ?
                                <p>
                                    Exonerado{" "}
                                    <strong>
                                        {this.state.Exonerado}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.Gratuitas) > 0 ?
                                <p>
                                    Gratuitas{" "}
                                    <strong>
                                        {this.state.Gratuitas}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.ICBPERPreventa) > 0 ?
                                <p>
                                    ICBPER{" "}
                                    <strong>
                                        {this.state.ICBPERPreventa}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.IGVPreventa) > 0 ?
                                <p>
                                    IGV{" "}
                                    <strong>
                                        {this.state.IGVPreventa}
                                    </strong>
                                </p>
                                : null
                            }
                            {parseFloat(this.state.redondeo) > 0 ?
                                <p>
                                    Redondeo <strong>
                                    {decimalAdjust('round', this.state.redondeo, -2)}
                                </strong>
                                </p>
                                : null
                            }

                        </div>
                        <div className="totals__container--item-total">
                            <span>{this.state.totalMonto}
                            </span>
                        </div>
                        <div className="totals__container--item">
                            <button
                                disabled={!(_.isNull(this.state.error) || _.isEmpty(this.state.error) || _.isUndefined(this.state.error))}
                                className="generar__boton btn btn-success"
                                type="submit"
                                onClick={() => this.handleGenerarPreventa(this.state.newPreventaId)}
                            >
                                Generar
                                {_.isNull(this.state.error) || _.isEmpty(this.state.error) || _.isUndefined(this.state.error) ? "" : "Ah ocurrido un error"}
                            </button>
                        </div>
                    </div>
                </div>

            </React.Fragment>
        )
    }
}

export default PreVentaAdd;
