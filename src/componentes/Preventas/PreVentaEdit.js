import React from "react";
import "react-moment";
import PageLoading from "../PageLoading.js";
import {Link} from 'react-router-dom'
import '../styles/PreVenta.css';
import Keyboard from "react-simple-keyboard";
import ModalCliente from '../clientes/ClienteModal';
import ClienteNuevo from '../clientes/ClientesNuevo';
//import {IGV,ICBPER} from '../../Global'
import DetalleProductoCarrito from './DetalleProductoCarrito'
import ListaProductos from './ListaProductos'
import BuscarClientePorDoc from './BuscarClientePorDoc'
import {notificationPrecioCosto, notificationStock0,
        notificationFacturaRUC, notificationBoletaValeDNI,
        notificationClienteNoExiste} from './PreVentaNotify'
import {FindPrecioMenor,FindPrecioEspecial,
        FindPrecioFamiliar,GetPrecioCosto,
        FindPrecioPorMayor} from './PreciosPreventa'
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import swal from "sweetalert";

class PreVentaEdit extends React.Component{
    constructor(){
        super();
        this.state = {
            /******************
            **PARA EL TECLADO**
            ***********/
            inputName: "",
            inputTeclado:{},
            item:{},
            //*****************/
            loading: true,
            error: null,
            IdTurno:null,
            buscar:"",
            IdCliente:"",
            IdEmpresa:"",
            Estado:"",
            IdPuntoVenta:"",
            dataProductos: {
                productos:[]
            },
            Documento:"",
            filtroTipoStock:1,
            checkfiltroTipoStock:true,
            dataDetalle:{
                respuesta:[]
            },
            detallePreventa:{
                detalleItem:[]
            },
            dataCliente:[],
            modalClienteIsOpen:false,
            totalMonto:0,
            IdPreventa:"",
            IdAlmacen:1,
            Codigo:"ABC",
            IdMoneda:1,
            TipoCambio:1,
            TasaIGV:"",
            TasaICBPER:"",
            Descuento:1,
            Total:1,
            IdModalidadPago:1,
            TiposDocumentosSunat:[],
            IdTipoDocumentoSunat:"",
            Alias:"",
            ICBPERRestar:0,
            VenderConStock:"",
            StockMasVendidos:[],
            StockPorCliente:[]
        }
        this.getProductos = this.getProductos.bind(this);
        this.handleChange = this.handleChange.bind(this);
        this.DocChange = this.DocChange.bind(this)
        this.GenerarPreVenta = this.GenerarPreVenta.bind(this)
        this.TipoStockChange = this.TipoStockChange.bind(this)
        this.handleTipoComprobante = this.handleTipoComprobante.bind(this)
        // /**FUNCION DE LOS 3 BOTONES DEL DETALLE, TIENEN QUE ESTAR PARA Q FUNCIONE
        //  ************* PORQUE ESTA EN OTRO COMPONENTE****************************
        //  ************************************************************************/
        this.AddProductoInList = this.AddProductoInList.bind(this)
        this.AgregarCantidadDet = this.AgregarCantidadDet.bind(this)
        this.RestarCantidadDet = this.RestarCantidadDet.bind(this)
        this.RemoveProductoInList = this.RemoveProductoInList.bind(this)
        this.PrecioChange = this.PrecioChange.bind(this)
    }

    componentDidMount = async () => {
        const IdPreventa = this.props.match.params.IdPreventa;
        this.getConfigVendeConStock();
        this.verificarTurno()
        this.getPreventaById(IdPreventa)
        .then(()=>{
            this.TraerClientePorDoc(this.state.Documento)
            this.getTiposDocumentoSunat(this.state.IdPuntoVenta)
            this.getProductos()
            .then(()=>{
                this.getProductosMasVendidos()
                this.getDetallePreventa(IdPreventa)
            })
        })
        this.intervalo=setInterval(this.getProductos,1000)
    };

    componentWillUnmount(){
        clearInterval(this.intervalo)
    }

    getConfigVendeConStock = async () => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/preVentas/getConfVenderConStock/${9}`);
            const data = await response.json();
            this.setState({VenderConStock:data[0].Estado})
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    verificarTurno = async() => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/cajas/verificar/Turno`);
            //console.log(response)
            const data = await response.json();
            //console.log(data)
            this.setState({
                loading: false,
                IdTurno:data.Turno?data.Turno[0][0].IdTurnoCaja:null
            })
            if (this.state.IdTurno===null) {
                this.props.history.push(`/AperturarTurnosMovcaja`)
            }
        } catch (error) {
            this.setState({loading: false, error: error})
        }
    }

    async getPreventaById(IdPreventa){
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(
                `/api/gestionPreventas/preventa/${IdPreventa}`
              );
              const preventa = await response.json();
              this.setState({
                IdPreventa: preventa.respuesta[0].IdPreventa,
                Total:preventa.respuesta[0].Total,
                IdCliente:preventa.respuesta[0].IdCliente,
                IdPuntoVenta:preventa.respuesta[0].IdPuntoVenta,
                IdEmpresa:preventa.respuesta[0].IdEmpresa,
                Estado:preventa.respuesta[0].Estado,
                TasaICBPER:preventa.respuesta[0].TasaICBPER,
                TasaIGV:preventa.respuesta[0].TasaIGV,
                Alias:preventa.respuesta[0].Alias,
                Documento:preventa.respuesta[0].NroTipoDocumento,
                loading: false,                
                IdTipoDocumentoSunat: preventa.respuesta[0].IdTipoDocumentoSunat
            })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
        
    }

    async getDetallePreventa(IdPreventa) {

          try {
            const response = await fetch(`/api/gestionPreventas/detallepreventa/${IdPreventa}`);
            const data = await response.json();
            this.setState({
              loading: false,
              dataDetalle: data
            });
            //console.log(this.state.dataDetalle.respuesta)
            this.MostrarListaDetalle(this.state.dataDetalle.respuesta)
          } catch (error) {
            this.setState({ loading: false, error: error });
          }
          
    }

    MostrarListaDetalle = async(listaItems) =>{
        //console.log(listaItems)
        for (let i = 0; i < listaItems.length; i++) {
            const item = this.state.dataProductos.productos.find( findProducto =>{
                return(
                    findProducto.IdStock == listaItems[i].IdStock && 
                    findProducto.IdPresentacion == listaItems[i].IdPresentacion &&
                    findProducto.IdPrecioPlantilla == 2
                )
            })
            if (item) {
                let detProd=this.state.dataDetalle.respuesta.map(dp=>({
                    ...dp,
                    mensaje:"",
                    IdPrecioPlantilla:item.IdPrecioPlantilla,
                    PrecioEspecial:FindPrecioEspecial(this.state.dataProductos.productos,listaItems[i]),
                    PrecioFamiliar:FindPrecioFamiliar(this.state.dataProductos.productos,listaItems[i]),
                    PrecioCosto:GetPrecioCosto(this.state.dataProductos.productos,listaItems[i]),
                    PrecioMenor:FindPrecioMenor(this.state.dataProductos.productos,listaItems[i])
                }))
                if (detProd[i].IdAfectacionIgv==19) {
                    detProd[i].PrecioReferencial=detProd[i].PrecioReferencial+0.1
                    detProd[i].PrecioVenta=detProd[i].PrecioVenta+0.1
                    detProd[i].Monto=detProd[i].PrecioVenta*detProd[i].Cantidad
                }
                this.state.detallePreventa.detalleItem.push(detProd[i])
                
            }
        }
        this.setState(this.state.detallePreventa)
        //console.log(this.state.detallePreventa)
        this.montoTotalDetalle(this.state.detallePreventa.detalleItem) 
    }

    montoTotalDetalle=(items)=>{

        /*******SACAR EL MONTO TOTAL SIN USAR FOR***********/
        const montoTotal = (total, {Monto}) => total + Monto
        this.setState({
            totalMonto: items.reduce(montoTotal,0)
        })
    }

    getProductos = async () =>{
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/preVentas/`);
            const productos = await response.json();
            this.setState({
                loading: false,
                dataProductos: productos
            });
            await this.AfectaIGV(this.state.dataProductos.productos)
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    getProductosMasVendidos = async () =>{
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/preVentas/getProductosMasVendidos`);
            const data = await response.json();
            this.ListaStockMasVendido(data.productos)

        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    getProductosPorCliente = async () =>{
        this.setState({ loading: true, error: null });
        
        try {
            const response = await fetch(`/api/preVentas/getProductosPorCliente/${this.state.IdCliente}`);
            const data = await response.json();
            
            this.ListaStockPorCliente(data.productos)
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    ListaStockPorCliente = async(data) =>{
        
        const listaProducto=this.state.dataProductos.productos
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

    ListaStockMasVendido(data){
        const listaProducto=this.state.dataProductos.productos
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
                loading:false,
                /**SI EXISTE EL CLIENTE ES = A DATA[0] Y SI NO, ES 0*/
                dataCliente:data[0]? data[0] : 0,
                IdCliente:data[0]? data[0].IdCliente : 0,
                Documento:data[0]? data[0].NroTipoDocumento:"",
                /**VACIA LA LISTA DE PRODUCTOS POR CLIENTE PARA LUEGO 
                 * VOLVERLA A LLENAR CON EL NUEVO IDCLIENTE A TRAER
                 */
                StockPorCliente:[]
                });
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

    AfectaIGV = async(productos) =>{
        for (let i = 0; i < productos.length; i++) {
            if (productos[i].IdAfectacionIgv<9) {
                productos[i].Precio=productos[i].Precio+(productos[i].Precio*this.state.TasaIGV)
            }else{
                if (productos[i].IdAfectacionIgv==19) {
                    productos[i].Precio = productos[i].Precio+(productos[i].Precio*this.state.TasaIGV)+this.state.TasaICBPER
                }
            }
        }
        this.setState(this.state.dataProductos)
    }

    RestarICBPER = (IdAfectacionIgv,precio) => {

        if (IdAfectacionIgv==19) {
            return(precio-this.state.TasaICBPER)
            
        }else{
            return(precio)
        }
    }

    RestadICBPERMonto = (IdAfectacionIgv,cantidad,monto) => {
        if (IdAfectacionIgv==19) {
            return(monto-(cantidad*this.state.TasaICBPER))
            
        }else{
            return(monto)
        }
    }

    RestarImpuestoBolsas = () => {
        const listaItems= this.state.detallePreventa.detalleItem
        let totalMonto=this.state.totalMonto

        for (let i = 0; i < listaItems.length; i++) {
            if (listaItems[i].IdAfectacionIgv==19) {
                totalMonto=totalMonto-(listaItems[i].Cantidad*this.state.TasaICBPER)
            }
        }
        this.setState({totalMonto:totalMonto})
        return (totalMonto)
    }

    getTiposDocumentoSunat = async (IdPuntoVenta) =>{
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/preVentas/TipoDocumentoSunat/${IdPuntoVenta}`);
            const data = await response.json();
            this.setState({
                loading: false,
                TiposDocumentosSunat:data.DocumentosSunat
            });
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    getBotonTipoComprobante = (IdTipoDocumentoSunat,NombreDocSunat) => {
        const DocumentosSunat = this.state.TiposDocumentosSunat
        const findTipoDoc = DocumentosSunat.filter((doc) => {
            return (
                doc.IdTipoDocumentoSunat == IdTipoDocumentoSunat
            )
        })
        if (findTipoDoc.length>0) {
            return(
                <React.Fragment>
                <button
                    type="button"
                    className={
                    this.state.IdTipoDocumentoSunat === IdTipoDocumentoSunat
                    ? "preventa__tipo--comprobante--item--active"
                    : "preventa__tipo--comprobante--item"
                    }
                    value={this.state.IdTipoDocumentoSunat}
                    onClick={()=>this.handleTipoComprobante(IdTipoDocumentoSunat)}
                >
                {NombreDocSunat}
                </button>
                </React.Fragment>
            )
        }
    }

    /* ***********************************************
     * FUNCIONES PARA EL TECLADO NUMERICO EN PANTALLA 
     * *****************INICIO*********************
     * ***********************************************/

    onChangeAll = inputObj => {
        
        //ESCRIBIR EN CANTIDAD DEL ITEM
        if (inputObj.Cantidad && this.state.inputName=="Cantidad") {
            const listaItems= this.state.detallePreventa.detalleItem
            const key=listaItems.indexOf(this.state.item)
            
            if (listaItems[key]) {
                const variacionStock = inputObj.Cantidad - listaItems[key].Cantidad
                listaItems[key].Cantidad=parseFloat(inputObj.Cantidad)
                listaItems[key].Monto=listaItems[key].Cantidad*listaItems[key].Precio
                this.setState(this.state.detallePreventa)

                this.ActualizarDetallePreventa(listaItems[key])
                this.ActualizarStockComprometidoPreventa(listaItems[key],variacionStock)
            }
            this.montoTotalDetalle(listaItems)
            
        }
        if (inputObj.PrecioVenta && this.state.inputName=="PrecioVenta") {
            const listaItems= this.state.detallePreventa.detalleItem
            const key=listaItems.indexOf(this.state.item)
            
            if (listaItems[key]) {
                listaItems[key].PrecioVenta=parseFloat(inputObj.PrecioVenta)
                listaItems[key].Monto=listaItems[key].PrecioVenta*listaItems[key].Cantidad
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

    setActiveInput = (item,inputName) => {
   
        this.setState({
            inputName: inputName,
            item:item
        }, () => {
            this.state.inputTeclado.Cantidad=item.Cantidad
            this.state.inputTeclado.PrecioVenta=item.PrecioVenta
            
            this.setState(this.state.inputTeclado)
        });
    }

    setActiveInputDoc = (inputName) => {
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
        },()=>{
            if (this.state.Documento.length==8 || this.state.Documento.length==11) {
                this.TraerClientePorDoc(this.state.Documento)
            }
        });
    }

    TipoStockChange = e => {
        this.setState({ filtroTipoStock: parseInt(e.target.value) });
    };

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

    handleTipoComprobante(IdTipoDocumentoSunat) {
        /******FACTURA SOLO SE PUEDE CON RUC Y BOLETA/VALE CON DNI********* */
        switch (IdTipoDocumentoSunat) {
            case 2:
                if (this.state.Documento.length===11 && this.state.IdCliente!=0) {
                    this.setState({
                        IdTipoDocumentoSunat: IdTipoDocumentoSunat
                    });
                }else{
                    notificationFacturaRUC()
                }
                break;
            default:
                if (this.state.Documento.length===8 && this.state.IdCliente!=0) {
                    this.setState({
                        IdTipoDocumentoSunat: IdTipoDocumentoSunat
                    });
                }else{
                    notificationBoletaValeDNI()
                }
                break;
        }
    }

    onChangeCheckBox = e => {

        const { name, checked } = e.target;
        /**SI FILTRO ES 1, EL FILTRO CAMBIA A 2 Y EL CHECK A FALSE */
        if(this.state.filtroTipoStock === 1){
            this.setState({[name]: 2,checkfiltroTipoStock: checked })
        }else{
            /**Y SI EL FILTRO ES 2, EL FILTRO CAMBIA A 1 Y EL CHECK A TRUE */
            this.setState({[name]: 1,checkfiltroTipoStock: checked})
        }
    };

    handleClickNuevo = ()=>{
        this.setState({
            modalClienteIsOpen:true,
            itemcliente:{
                ... this.state.itemcliente,
                idcliente: null,
            }
        })
    }

    handleCloseModal = () => {
        this.setState({modalClienteIsOpen:false})
    }

    StockDisponible=producto=>{
        const listaProducto=this.state.dataProductos.productos
        if (producto.IdTipoStock==1) {
            
            const findStockComprometidoPreVentaCC= listaProducto.find( findItem =>{    
                return(findItem.IdProducto == producto.IdProducto && 
                    findItem.IdPresentacion == producto.IdPresentacion
                    && findItem.IdTipoStock==3 && findItem.IdPrecioPlantilla==2)
            })
            return ((producto.Stock-findStockComprometidoPreVentaCC.Stock).toFixed(2))
         }else{
            if (producto.IdTipoStock==2) {
                const findStockComprometidoPreVentaSC= listaProducto.find( findItem =>{    
                    return(findItem.IdProducto == producto.IdProducto && 
                        findItem.IdPresentacion == producto.IdPresentacion
                        && findItem.IdTipoStock==5 && findItem.IdPrecioPlantilla==2)
                });
                /**ESTE IF ESTA PARA QUITAR UN VEZ TODOS TENGAN TIPOSTOCK=5 */
                if (findStockComprometidoPreVentaSC) {
                    return ((producto.Stock-findStockComprometidoPreVentaSC.Stock).toFixed(2)) 
                }else{return (producto.Stock.toFixed(2))}
                
            }
         }
    }

    AddProductoInList(item){

        //VER SI HAY STOCK DISPONIBLE  
        const Stock=this.StockDisponible(item)
        //console.log(item)

        if (Stock>=1 || this.state.VenderConStock==1) {
            this.state.dataDetalle.respuesta.push(item)
            this.setState(this.state.dataDetalle)

            const listaItems= this.state.detallePreventa.detalleItem

            //ENCONTRAR EL ELEMENTO EN EL ARRAY DEL DETALLE
            const findItemArray= listaItems.find( findItem =>{
                /**SI EL IDSTOCK E IDPRESENTACION SON IGUALES ENTONCES YA EXISTE 
                 * EN EL ARRAY Y RETORNA ESE ITEM********************************/
                return(findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                    )
            })

            /*******SI EL ELEMENTO NO EXISTE EN EL ARRAY, LO AGREGA*********/
            if (!findItemArray) {
                /****NUEVO ARRAY CON CANTIDAD, MONTO  Y OTROS AGREGADO AL ELEMENTO****/
                let detProd=this.state.dataDetalle.respuesta.map(dp=>({
                    ...dp,
                    Cantidad:1, 
                    PrecioVenta:dp.Precio, 
                    Monto:dp.Precio,
                    mensaje:"",
                    IdDetallePreventa:"",
                    PrecioReferencial:dp.Precio,
                    PrecioEspecial:FindPrecioEspecial(this.state.dataProductos.productos,item),
                    PrecioFamiliar:FindPrecioFamiliar(this.state.dataProductos.productos,item),
                    PrecioCosto:GetPrecioCosto(this.state.dataProductos.productos,item),
                    PrecioMenor:FindPrecioMenor(this.state.dataProductos.productos,item)
                }))
                /**SE AGREGA AL STATE SOLO EL ULTIMO ELEMENTO DE DETPROD QUE ES EL ULTIMO AGREGADO** */
                this.state.detallePreventa.detalleItem.push(detProd[detProd.length-1])
                this.setState(this.state.detallePreventa)
                this.montoTotalDetalle(this.state.detallePreventa.detalleItem) 
                this.AddDetallePreVenta(detProd[detProd.length-1])
                
            }else{//SI YA EXISTE, AUMENTA EN CANTIDAD 1
                console.log(findItemArray)
                findItemArray.Cantidad++
                findItemArray.Monto=findItemArray.Cantidad*findItemArray.PrecioVenta
                this.setState(this.state.detallePreventa)
                this.montoTotalDetalle(this.state.detallePreventa.detalleItem) 
                this.ActualizarDetallePreventa(findItemArray)
                this.ActualizarStockComprometidoPreventa(item,1)
            }
        }else{
            notificationStock0(item)
        }
    }

    RemoveProductoInList(item){
        //console.log(item)
        this.state.dataDetalle.respuesta.splice(this.state.dataDetalle.respuesta.indexOf(item),1)
        this.setState(this.state.dataDetalle)
        //console.log(this.state.dataDetalle.respuesta)
        this.state.detallePreventa.detalleItem.splice(this.state.detallePreventa.detalleItem.indexOf(item),1)
        this.setState(this.state.dataDetalle)
        //console.log(this.state.detallePreventa.detalleItem)
        this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
        this.RemoveDetallePreVenta(item)
        this.ActualizarStockComprometidoPreventa(item,0-item.Cantidad)
        
    }

    AgregarCantidadDet(item){
        //console.log(item)
        const Stock=this.StockDisponible(item)
        //console.log(Stock)
        if (Stock>=1 || this.state.VenderConStock==1){
            const listaItems= this.state.detallePreventa.detalleItem
            const key=listaItems.indexOf(item)

            listaItems[key].Cantidad++

            FindPrecioPorMayor(this.state.dataProductos.productos,item)

            listaItems[key].Monto=listaItems[key].Cantidad*listaItems[key].PrecioVenta
            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(listaItems)
            this.ActualizarDetallePreventa(item)
            this.ActualizarStockComprometidoPreventa(item,1)

        }else{
            notificationStock0(item)
        }
    }

    RestarCantidadDet(item){
        //console.log(item)
        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)

        if (listaItems[key].Cantidad>1) {
            listaItems[key].Cantidad--

            listaItems[key].Monto=listaItems[key].Cantidad*listaItems[key].PrecioVenta
            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(listaItems)

            this.ActualizarDetallePreventa(item)
            this.ActualizarStockComprometidoPreventa(item,-1)
        }
    }

    /**************************************************************************** */
    /**ACTUALIZA EL STOCK COMPROMETIDO PREVENTA SEGUN LA VARIACION EN LA CANTIDAD */
    /**************************************************************************** */
    ActualizarStockComprometidoPreventa = async( item,variacionStock ) => {
        //console.log(item)
        const listaProducto=this.state.dataProductos.productos
        let findStockComprometido=""
        if (item.IdTipoStock==1) {
            findStockComprometido = listaProducto.find( findItem =>{    
                return(findItem.IdProducto == item.IdProducto && findItem.IdPresentacion == item.IdPresentacion
                    && findItem.IdPrecioPlantilla == item.IdPrecioPlantilla && findItem.IdTipoStock == 3)
                    
            })    
        }else{
            if (item.IdTipoStock==2) {
                findStockComprometido = listaProducto.find( findItem =>{    
                    return(findItem.IdProducto == item.IdProducto && findItem.IdPresentacion == item.IdPresentacion
                        && findItem.IdPrecioPlantilla == item.IdPrecioPlantilla && findItem.IdTipoStock == 5)
                })
            }
        }
        
        try {
            fetch(`/api/preVentas/editStockCompromPreV/${findStockComprometido.IdStock}`,{
                method:"PUT",
                body: JSON.stringify({
                    variacionStock:variacionStock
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

    PrecioChange = (e,item) => {
        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)

        const {value } = e.target;

        listaItems[key].Precio=value
        listaItems[key].PrecioVenta=value

        this.setState(this.state.detallePreventa)
        listaItems[key].Monto=value*listaItems[key].Cantidad
        this.montoTotalDetalle(listaItems)

        this.ActualizarDetallePreventa(listaItems[key])
    }

    FindPrecioCosto = item =>{

        if (item.PrecioVenta < item.PrecioCosto) {
            item.mensaje=`PRECIO INGRESADO ${item.PrecioVenta} ES MENOR AL PRECIO DE COSTO DEL PRODUCTO ${item.PrecioCosto}`
            item.PrecioVenta=item.PrecioCosto
            item.Monto=item.PrecioVenta*item.Cantidad
            notificationPrecioCosto(item)
            item.mensaje=""
            this.setState(this.state.detallePreventa,this.ActualizarDetallePreventa(item))
            this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
        }else{item.mensaje=""}
        
    }

    InputCantidadDetalleChange = (event,item) => {
        const Stock=this.StockDisponible(item)

        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)
    
        const {value} = event.target;

        // if (Stock>=value || this.state.VenderConStock==1){
            const variacionStock = value - listaItems[key].Cantidad

            listaItems[key].Cantidad=value

            FindPrecioPorMayor(this.state.dataProductos.productos,item)
            
            listaItems[key].Monto=value*listaItems[key].PrecioVenta

            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(listaItems)
            
            this.ActualizarDetallePreventa(listaItems[key])
            this.ActualizarStockComprometidoPreventa(listaItems[key],variacionStock)
        // }else{
        //     console.log(value)
        //     notificationStock0(item)
        // }

    };

    InputPrecioVentaChange =(event,item)=>{
        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)
        
        const {value } = event.target;

        listaItems[key].PrecioVenta=value

        this.setState(this.state.detallePreventa)
        if (item.mensaje=="") {
            listaItems[key].Monto=value*listaItems[key].Cantidad
            this.montoTotalDetalle(listaItems)
        }
       
        this.ActualizarDetallePreventa(listaItems[key])
    }

    AddDetallePreVenta=(item)=>{
        this.setState({ loading: true, error: null });
            try {
                fetch("/api/preVentas/addDetalle",{
                    method: "POST",
                    body: JSON.stringify({
                        IdPreventa:this.state.IdPreventa,
                        Cantidad:item.Cantidad,
                        Monto:this.RestadICBPERMonto(item.IdAfectacionIgv,item.Cantidad,item.Monto),
                        IdStock:item.IdStock,
                        IdPresentacion:item.IdPresentacion,
                        IdAfectacionIgv:item.IdAfectacionIgv,
                        Descuento:0,
                        PrecioReferencial:this.RestarICBPER(item.IdAfectacionIgv,item.Precio),
                        PrecioVenta:this.RestarICBPER(item.IdAfectacionIgv,item.PrecioVenta)
                    }),
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    }
                }).then(res => res.json())
                .then(data => {
                    /*TRAE EL NUEVO IDDETALLEPREVENTA, RESULTADO DEL STOREDPROCEDURE*/
                    item.IdDetallePreventa=data
                    this.setState(this.state.detallePreventa)
                })
                .catch(err => console.log(err));
            } catch (error) {
                this.setState({
                    loading: false,
                    error: error
                });
            }   
        this.ActualizarStockComprometidoPreventa(item,1)
        
    }

    RemoveDetallePreVenta = item => {
        this.setState({ loading: true, error: null });

        try {
            fetch(`/api/preVentas/deleteDetPreVenta/${item.IdDetallePreventa}`,{
                method:"DELETE",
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

    ActualizarDetallePreventa = item => {
        //console.log(item)
        try {
            fetch(`/api/preVentas/editDet/${item.IdDetallePreventa}`,{
                method:"PUT",
                body: JSON.stringify({
                    IdPreventa:this.state.IdPreventa,
                    IdStock:item.IdStock,
                    IdPresentacion:item.IdPresentacion,
                    Cantidad:item.Cantidad,
                    Monto:this.RestadICBPERMonto(item.IdAfectacionIgv,item.Cantidad,item.Monto),
                    PrecioVenta:this.RestarICBPER(item.IdAfectacionIgv,item.PrecioVenta),
                    Precio:item.PrecioReferencial
                    
                }),
                headers: {
                  Accept: "application/json",
                  "Content-Type": "application/json"
                }
            }).then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log(err))
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    GenerarPreVenta = IdPreventa => {
        this.setState({ loading: true, error: null });
        if (this.state.IdCliente!=0) {
            try {
                this.RestarImpuestoBolsas()
                fetch(`/api/preVentas/GenerarPreVenta/${IdPreventa}`,{
                    method:"PUT",
                    body: JSON.stringify({
                        Estado:"GENERADO",
                        IdCliente:this.state.IdCliente,
                        Total:this.RestarImpuestoBolsas(),
                        Alias:this.state.Alias,
                        IdTipoDocumentoSunat:this.state.IdTipoDocumentoSunat
                    }),
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    }
                })
                .then(res => res.json())
                .then(() => 
                    this.props.history.push(this.props.location.from || `/preVentas/preventasList`))
                .catch(err => console.log(err));
                
            } catch (error) {
                this.setState({
                    loading: false,
                    error: error
                });
            }
        }else{
            notificationClienteNoExiste()
        }
    }

    handleOnDeletePreventa(listaDetalle,IdPreventa) {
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
                .then(()=>{this.DeletePreventa(IdPreventa)})
          }
        };
      }

    CancelarPreVenta = async (listaDetalle) =>{
        for (let i = 0; i < listaDetalle.length; i++) {
            this.ActualizarStockComprometidoPreventa(listaDetalle[i],0-listaDetalle[i].Cantidad)
        }
    }

    DeletePreventa = async (IdPreventa) => {
        if (this.props.location.from) {
            return this.props.history.push(this.props.location.from)
        }
        try {
            fetch(`/api/preVentas/deletePreVenta/${IdPreventa}`,{
                method:"DELETE",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
            .then(()=>this.props.history.push(`/preVentas/preventasList`))
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
    }

    render(){
        if (this.state.loading === true && this.state.dataProductos === undefined) {
            return (
              <React.Fragment>
                <Header
                    parent_icon={parent_icon_header}
                    child_icon={child_icon_header}
                    parent="PreVenta"
                    child="Ver"
                />
                <div className="d-flex justify-content-center">
                  <label>Cargando...</label>
                  <div className="spinner-border text-primary ml-3" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              </React.Fragment>
            );
        }
        if (this.state.dataProductos.productos.length===0 || this.state.IdTurno===null){
            return(
                <React.Fragment>
                    <div>
                        <PageLoading />
                    </div>
                </React.Fragment>
            )
        }else{
            const filtrarProductos = this.state.dataProductos.productos.filter((Listproductos) => {
                return (
                    Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
                    .concat(Listproductos.CodigoBarra).concat(Listproductos.Codigo)
                    .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
                    Listproductos.IdTipoStock==this.state.filtroTipoStock && Listproductos.IdPrecioPlantilla==2
                    && Listproductos.IdAlmacen == this.state.IdAlmacen
                )
            })
            const productosMasVendidos = this.state.StockMasVendidos.filter((Listproductos) => {
                return (
                    Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
                    .concat(Listproductos.CodigoBarra).concat(Listproductos.Codigo)
                    .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
                    Listproductos.IdTipoStock==this.state.filtroTipoStock && Listproductos.IdPrecioPlantilla==2
                    && Listproductos.IdAlmacen == this.state.IdAlmacen
                )
            })
            const productosPorCliente = this.state.StockPorCliente.filter((Listproductos) => {
                return (
                    Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
                    .concat(Listproductos.CodigoBarra).concat(Listproductos.Codigo)
                    .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
                    Listproductos.IdTipoStock==this.state.filtroTipoStock && Listproductos.IdPrecioPlantilla==2
                    && Listproductos.IdAlmacen == this.state.IdAlmacen
                )
            })
            if(this.state.error){
                return `Error: ${this.state.error.message}!!`;
            }
            if (filtrarProductos.length===0){
                return(
                    <React.Fragment>
                    <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="PreVenta"
                        child="Ver"
                    />
                    <div className="p-4">
                    <div className="row justify-content-md-center">
                        <div className="card bg-light">
                            <div className="card-body">
                            <div className="col col-lg-12">
                            <div className="row form-group col-12">
                                <div className="col-6">

                                    {/* *************************
                                      ***BUSCAR CLIENTE POR DOC**
                                      ***************************/}
                                    <BuscarClientePorDoc
                                        DocChange={this.DocChange}
                                        Documento={this.state.Documento}
                                        setActiveInputDoc={this.setActiveInputDoc}
                                        TraerClientePorDoc={this.TraerClientePorDoc}
                                        dataCliente={this.state.dataCliente}
                                        handleClickNuevo={this.handleClickNuevo}
                                        Alias={this.state.Alias}
                                        AliasChange={this.AliasChange}
                                    />

                                    {/* *********************
                                     ***CARRITTO DE DETALLE**
                                    *************************/}
                                    <DetalleProductoCarrito
                                        detallePreventa={this.state.detallePreventa}
                                        InputCantidadDetalleChange={this.InputCantidadDetalleChange}
                                        // InputMontoChange={this.InputMontoChange}
                                        InputPrecioVentaChange={this.InputPrecioVentaChange}
                                        setActiveInput={this.setActiveInput}
                                        AgregarCantidadDet={this.AgregarCantidadDet}
                                        RestarCantidadDet={this.RestarCantidadDet}
                                        RemoveProductoInList={this.RemoveProductoInList}
                                        FindPrecioCosto = {this.FindPrecioCosto}
                                        PrecioChange = {this.PrecioChange}
                                    />
                                </div>
                                {/* <div className="col-3">
                                    <Keyboard
                                        keyboardRef={r => (this.keyboard = r)}
                                        layout={{
                                            'default': [
                                                "1 2 3", "4 5 6", "7 8 9", "{bksp} 0 ."
                                            ]
                                        }}
                                        display={{
                                            '{bksp}': `x`,
                                        }}
                                        inputName={this.state.inputName}
                                        onChangeAll={inputObj => this.onChangeAll(inputObj)}
                                        //onKeyPress={button => this.onKeyPress(button)}
                                    />                                   
                                </div> */}
                                <div className="col-5">
                                    <div className="row form-group encabezadoPV">
                                        {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                        <div className="preventa__tipo--comprobante">
                                            {
                                                this.getBotonTipoComprobante(2,"Factura")
                                            }
                                            {
                                                this.getBotonTipoComprobante(4,"Boleta")
                                            }
                                            {
                                                this.getBotonTipoComprobante(1,"Vale")
                                            }
                                        </div>
                                        {/* ***************************** */}
                                    </div>
                                    <div className="row form-group">
                                        <input type="text" placeholder="Buscar Producto" className="PreVBuscarProducto mr-2" value={this.state.buscar}
                                                onChange={this.handleChange} autoFocus/>
                                            <label className="mr-2 mt-1">Con Comprobante</label>
                                            <input
                                                type="checkbox"
                                                name="filtroTipoStock"
                                                className="filtroTipoStock mt-2"
                                                onChange={this.onChangeCheckBox}
                                                value={this.state.filtroTipoStock}
                                                checked={this.state.checkfiltroTipoStock}
                                        />    
                                    </div>
                                    <div className="row form-group">
                                        {/* PESTAÑAS LISTAS DE PRODUCTOS */}
                                        <ul className="nav nav-pills" id="pills-tab" role="tablist">
                                            <li className="nav-item">
                                                <a className="nav-link active" id="pills-general-tab" data-toggle="pill" href="#pills-general" role="tab" aria-controls="pills-general" aria-selected="true">General</a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" id="pills-cliente-tab" data-toggle="pill" href="#pills-cliente" role="tab" aria-controls="pills-cliente" aria-selected="false">Por Cliente</a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" id="pills-vendidos-tab" data-toggle="pill" href="#pills-vendidos" role="tab" aria-controls="pills-vendidos" aria-selected="false">+ Vendidos</a>
                                            </li>
                                        </ul>
                                        {/* **************************** */}
                                        <div className="tab-content mt-1s" id="pills-tabContent">
                                            <div className="tab-pane fade show active" id="pills-general" role="tabpanel" aria-labelledby="pills-general-tab">
                                                <div id="tableProdPreventa">
                                                    <table className="table table-hover">
                                                        <tbody>
                                                            No hay coincidencias
                                                        </tbody>
                                                    </table>
                                                </div>      
                                            </div>
                                            <div className="tab-pane fade" id="pills-cliente" role="tabpanel" aria-labelledby="pills-cliente-tab">
                                                <div id="tableProdPreventa2">
                                                    <table className="table table-hover">
                                                        <tbody>
                                                            No hay coincidencias
                                                        </tbody>
                                                    </table>
                                                </div>                 
                                            </div>
                                            <div className="tab-pane fade" id="pills-vendidos" role="tabpanel" aria-labelledby="pills-vendidos-tab">
                                                <div id="tableProdPreventa3">
                                                    <table className="table table-hover">
                                                        <tbody>
                                                            No hay coincidencias
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div> 
                                </div>
                            </div>
                            {<ModalCliente  isOpen={this.state.modalClienteIsOpen} onClose={this.handleCloseModal}
                                title="NUEVO CLIENTE" >
                                <ClienteNuevo onClose={this.handleCloseModal} /*listaClientes={this.listaClientes}*//>
                            </ModalCliente>}
                            </div>
                            </div>
                        </div>
                        <div className="totals__container">
                            <div className="totals__container--item-total">
                                <p>Total S./</p>
                                <input type="text" value={this.state.totalMonto.toFixed(2)} readOnly></input>
                            </div>
                            <div className="totals__container--item">
                                <button
                                    className="generar__boton btn btn-primary"
                                    onClick={()=>this.GenerarPreVenta(this.state.IdPreventa)}
                                >
                                Generar
                                </button>
                                <button
                                    className="cancelar__boton btn btn-danger ml-2"
                                    onClick={this.handleOnDeletePreventa(
                                        this.state.detallePreventa.detalleItem,
                                        this.state.IdPreventa
                                        )}
                                >
                                Cancelar Preventa
                                </button>
                            </div>
                        </div> 
                    </div>  
                    </div>
                 
                    </React.Fragment>
                )
            }
            return(
                <React.Fragment>
                    <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="PreVenta"
                        child="Ver"
                    />
                    <div className="p-4">
                    <div className="row justify-content-md-center">
                        <div className="card bg-light">
                            <div className="card-body">
                            <div className="col col-lg-12">
                            <div className="row form-group col-12">
                                <div className="col-6">

                                    {/* *************************
                                      ***BUSCAR CLIENTE POR DOC**
                                      ***************************/}
                                    <BuscarClientePorDoc
                                        DocChange={this.DocChange}
                                        Documento={this.state.Documento}
                                        setActiveInputDoc={this.setActiveInputDoc}
                                        TraerClientePorDoc={this.TraerClientePorDoc}
                                        dataCliente={this.state.dataCliente}
                                        handleClickNuevo={this.handleClickNuevo}
                                        Alias={this.state.Alias}
                                        AliasChange={this.AliasChange}
                                    />

                                    {/* *********************
                                     ***CARRITTO DE DETALLE**
                                    *************************/}
                                    <DetalleProductoCarrito
                                        detallePreventa={this.state.detallePreventa}
                                        InputCantidadDetalleChange={this.InputCantidadDetalleChange}
                                        // InputMontoChange={this.InputMontoChange}
                                        InputPrecioVentaChange={this.InputPrecioVentaChange}
                                        setActiveInput={this.setActiveInput}
                                        AgregarCantidadDet={this.AgregarCantidadDet}
                                        RestarCantidadDet={this.RestarCantidadDet}
                                        RemoveProductoInList={this.RemoveProductoInList}
                                        FindPrecioCosto = {this.FindPrecioCosto}
                                        PrecioChange = {this.PrecioChange}
                                    />
                                </div>
                                {/* <div className="col-3">
                                    <Keyboard
                                        keyboardRef={r => (this.keyboard = r)}
                                        layout={{
                                            'default': [
                                                "1 2 3", "4 5 6", "7 8 9", "{bksp} 0 ."
                                            ]
                                        }}
                                        display={{
                                            '{bksp}': `x`,
                                        }}
                                        inputName={this.state.inputName}
                                        onChangeAll={inputObj => this.onChangeAll(inputObj)}
                                        //onKeyPress={button => this.onKeyPress(button)}
                                    />                                   
                                </div> */}
                                <div className="col-5">
                                    <div className="row form-group encabezadoPV">
                                        {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                        <div className="preventa__tipo--comprobante">
                                            {
                                                this.getBotonTipoComprobante(2,"Factura")
                                            }
                                            {
                                                this.getBotonTipoComprobante(4,"Boleta")
                                            }
                                            {
                                                this.getBotonTipoComprobante(1,"Vale")
                                            }
                                        </div>
                                        {/* ***************************** */}
                                    </div>
                                    <div className="row form-group">
                                        <input type="text" placeholder="Buscar Producto" className="PreVBuscarProducto mr-2" value={this.state.buscar}
                                                onChange={this.handleChange} autoFocus/>
                                            <label className="mr-2 mt-1">Con Comprobante</label>
                                            <input
                                                type="checkbox"
                                                name="filtroTipoStock"
                                                className="filtroTipoStock mt-2"
                                                onChange={this.onChangeCheckBox}
                                                value={this.state.filtroTipoStock}
                                                checked={this.state.checkfiltroTipoStock}
                                        />    
                                    </div>
                                    <div className="row form-group">
                                        {/* PESTAÑAS LISTAS DE PRODUCTOS */}
                                        <ul className="nav nav-pills" id="pills-tab" role="tablist">
                                            <li className="nav-item">
                                                <a className="nav-link active" id="pills-general-tab" data-toggle="pill" href="#pills-general" role="tab" aria-controls="pills-general" aria-selected="true">General</a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" id="pills-cliente-tab" data-toggle="pill" href="#pills-cliente" role="tab" aria-controls="pills-cliente" aria-selected="false">Por Cliente</a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" id="pills-vendidos-tab" data-toggle="pill" href="#pills-vendidos" role="tab" aria-controls="pills-vendidos" aria-selected="false">+ Vendidos</a>
                                            </li>
                                        </ul>
                                        {/* **************************** */}
                                        <div className="tab-content mt-1s" id="pills-tabContent">
                                            <div className="tab-pane fade show active" id="pills-general" role="tabpanel" aria-labelledby="pills-general-tab">
                                                <div id="tableProdPreventa">
                                                    <table className="table table-hover">
                                                        <thead>
                                                            <tr>
                                                                <th>
                                                                Producto
                                                                </th>
                                                                <th>
                                                                Precio
                                                                </th>
                                                                <th>
                                                                Stock
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <ListaProductos
                                                                listaProductos={filtrarProductos}
                                                                AddProductoInList={this.AddProductoInList}
                                                                StockDisponible={this.StockDisponible}
                                                            />
                                                        </tbody>
                                                    </table>
                                                </div>      
                                            </div>
                                            <div className="tab-pane fade" id="pills-cliente" role="tabpanel" aria-labelledby="pills-cliente-tab">
                                                <div id="tableProdPreventa2">
                                                    <table className="table table-hover">
                                                        <thead>
                                                            <tr>
                                                                <th>
                                                                Producto
                                                                </th>
                                                                <th>
                                                                Precio
                                                                </th>
                                                                <th>
                                                                Stock
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <ListaProductos
                                                                listaProductos={productosPorCliente}
                                                                AddProductoInList={this.AddProductoInList}
                                                                StockDisponible={this.StockDisponible}
                                                            />
                                                            </tbody>
                                                        </table>
                                                </div>                 
                                            </div>
                                            <div className="tab-pane fade" id="pills-vendidos" role="tabpanel" aria-labelledby="pills-vendidos-tab">
                                                <div id="tableProdPreventa3">
                                                    <table className="table table-hover">
                                                        <thead>
                                                            <tr>
                                                                <th>
                                                                Producto
                                                                </th>
                                                                <th>
                                                                Precio
                                                                </th>
                                                                <th>
                                                                Stock
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <ListaProductos
                                                                listaProductos={productosMasVendidos}
                                                                AddProductoInList={this.AddProductoInList}
                                                                StockDisponible={this.StockDisponible}
                                                            />
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div> 
                                </div>
                            </div>
                            {<ModalCliente  isOpen={this.state.modalClienteIsOpen} onClose={this.handleCloseModal}
                                title="NUEVO CLIENTE" >
                                <ClienteNuevo onClose={this.handleCloseModal} listaClientes=""/>
                            </ModalCliente>}
                            </div>
                            </div>
                        </div>
                    </div>     
                    </div>
                    <div className="totals__container">
                        <div className="totals__container--item-total">
                            <p>Total S./</p>
                            <input type="text" value={this.state.totalMonto.toFixed(2)} readOnly></input>
                        </div>
                        <div className="totals__container--item">
                            <button
                                className="generar__boton btn btn-primary"
                                onClick={()=>this.GenerarPreVenta(this.state.IdPreventa)}
                            >
                            Generar
                            </button>
                            {   /****SI EXISTE LOCATION.FROM, REGRESA NULL** */
                                this.props.location.from ? null:
                                /**Y SI NO EXISTE, REGRESA EL BOTON** */
                                <button
                                className="cancelar__boton btn btn-danger ml-2"
                                onClick={this.handleOnDeletePreventa(
                                    this.state.detallePreventa.detalleItem,
                                    this.state.IdPreventa
                                    )}
                                >
                                Cancelar Preventa
                                </button>
                            }
                            
                        </div>
                    </div> 
                    
                </React.Fragment>
            )
        }
    }
}

export default PreVentaEdit