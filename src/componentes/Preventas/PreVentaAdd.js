import React from "react";
import "react-moment";
import PageLoading from "../PageLoading.js";
import {Link} from 'react-router-dom'
import '../styles/PreVenta.css';
import Keyboard from "react-simple-keyboard";
import ModalCliente from '../clientes/ClienteModal';
import ClienteNuevo from '../clientes/ClientesNuevo';
import {IGV,ICBPER} from '../../Global'
import DetalleProductoCarrito from './DetalleProductoCarrito'
import ListaProductos from './ListaProductos'
import BuscarClientePorDoc from './BuscarClientePorDoc'
import {notificationPrecioCosto, notificationStock0} from './PreVentaNotify'
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";

class PreVentaAdd extends React.Component{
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
            buscar:"",
            IdCliente:"",
            Estado:"GENERANDO",
            IdPuntoVenta:1,
            dataProductos: {
                productos:[]
            },
            Documento:"",
            filtroTipoStock:1,
            checkfiltroTipoStock:true,
            dataDetalle:{
                item:[]
            },
            detallePreventa:{
                detalleItem:[]
            },
            dataCliente:[],
            modalClienteIsOpen:false,
            totalMonto:0,
            newPreventaId:"",
            IdAlmacen:1,
            Codigo:"ABC",
            IdMoneda:1,
            TipoCambio:1,
            TasaIGV:IGV,
            TasaICBPER:ICBPER,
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
        this.NewPreVenta = this.NewPreVenta.bind(this)
        this.TipoStockChange = this.TipoStockChange.bind(this)
        this.handleTipoComprobante = this.handleTipoComprobante.bind(this)
        //funcion de los 3 botones del detalle, tienen q estar para q funcione
        // xq esta en otro componente
        this.AddProductoInList = this.AddProductoInList.bind(this)
        this.AgregarCantidadDet = this.AgregarCantidadDet.bind(this)
        this.RestarCantidadDet = this.RestarCantidadDet.bind(this)
        this.RemoveProductoInList = this.RemoveProductoInList.bind(this)
    }
    
    componentDidMount = async () => {
        this.getProductos();
        this.getConfigVendeConStock();
        /**PRIMERO SE EJECUTAN LAS FUNCIONES DEL PROMISE Y LUEGO CONTINUA AL NEWPREVENTA */
        await Promise.all([
            await this.TraerClientePorDoc("99999999"),
            this.getTiposDocumentoSunat()
        ])
        this.NewPreVenta()
        this.intervalo=setInterval(this.getProductos,1000)
    };

    componentWillUnmount(){
        clearInterval(this.intervalo)

    }

    getTiposDocumentoSunat = async () =>{
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/preVentas/TipoDocumentoSunat/${this.state.IdPuntoVenta}`);
            const data = await response.json();
            this.setState({
                loading: false,
                TiposDocumentosSunat:data.DocumentosSunat,
                IdTipoDocumentoSunat:data.DocumentosSunat[0].IdTipoDocumentoSunat
            });
        } catch (error) {
            this.setState({ loading: false, error: error });
        }

    }

    getBotonTipoComprobante = (IdTipoDocumentoSunat,NombreDocSunat) => {
        const DocumentosSunat = this.state.TiposDocumentosSunat
        //console.log(DocumentosSunat)
        const findTipoDoc = DocumentosSunat.filter((doc) => {
            return (
                doc.IdTipoDocumentoSunat == IdTipoDocumentoSunat
            )
        })
        //console.log(findTipoDoc)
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
    
    getProductos = async () =>{
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/preVentas/`);
            const productos = await response.json();
            this.setState({
                loading: false,
                dataProductos: productos
            });
            this.AfectaIGV(this.state.dataProductos.productos)
            /*PARA Q SOLO SE EJECUTE UNA VEZ, CUANDO EL STATE TIENE LENGTH=0*/
            if (this.state.StockMasVendidos.length<1) {
               this.getProductosMasVendidos()
               this.getProductosPorCliente()
            }
        } catch (error) {
            this.setState({ loading: false, error: error });
        }

    }
    /********************************************* */
    /**CALCULAR EL PRECIO CON IGV SI CORRESPONDE** */
    /********************************************* */
    AfectaIGV = productos =>{
        for (let i = 0; i < productos.length; i++) {
            if (productos[i].IdAfectacionIgv<9) {
                productos[i].Precio=productos[i].Precio+(productos[i].Precio*IGV)
                
            }else{
                if (productos[i].IdAfectacionIgv==19) {
                    productos[i].Precio=productos[i].Precio+(productos[i].Precio*IGV)+ICBPER
                }
            }
        }
        this.setState(this.state.dataProductos)
    }

    handleChange = (e) => {
        this.setState({
            buscar: e.target.value
        });
        
    }

    TipoStockChange = e => {
        this.setState({ filtroTipoStock: parseInt(e.target.value) });

    };

    handleTipoComprobante(IdTipoDocumentoSunat) {
        this.setState({
          IdTipoDocumentoSunat: IdTipoDocumentoSunat
        });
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

    DocChange = (e) => {

        this.setState({
            Documento: e.target.value
        },()=>{
            if (this.state.Documento.length==8 || this.state.Documento.length==11) {
                this.TraerClientePorDoc(this.state.Documento)
            }
        });
        
    }

    AliasChange = e => {
        this.setState({
            Alias: e.target.value
        });
    }

    /* ***********************************************
     * FUNCIONES PARA EL TECLADO NUMERICO EN PANTALLA 
     * *****************INICIO*********************
     * ***********************************************/

    onChangeAll = inputObj => {
        
        //escribir en Cantidad del item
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

        //escribir en documento para buscar al cliente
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
        //console.log(this.state.StockPorCliente)
    }

    AddProductoInList(item){

        //VER SI HAY STOCK DISPONIBLE  
        const Stock=this.StockDisponible(item)

        if (Stock>=1 || this.state.VenderConStock==1) {
            this.state.dataDetalle.item.push(item)
            this.setState(this.state.dataDetalle)

            const listaItems= this.state.detallePreventa.detalleItem

            //encontrar el elemento en el array del detalle
            const findItemArray= listaItems.find( findItem =>{
                //si el idstock e idpresentacion son iguales entonces ya existe en el array y retorna ese item
                return(findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                    )
            })

            //si el elemento no existe en el array, lo agrega
            if (!findItemArray) {
                //nuevo array con cantidad y monto agregado al elemento
                let detProd=this.state.dataDetalle.item.map(dp=>({
                    ...dp,
                    Cantidad:1, 
                    PrecioVenta:dp.Precio.toFixed(2), 
                    Monto:dp.Precio,
                    mensaje:"",
                    IdDetallePreventa:"",
                    PrecioEspecial:this.FindPrecioEspecial(item),
                    PrecioFamiliar:this.FindPrecioFamiliar(item),
                    PrecioCosto:this.GetPrecioCosto(item)
                }))
                
                //se agrega al state solo el ultimo elemento de detprod q es e ultimo agregado
                this.state.detallePreventa.detalleItem.push(detProd[detProd.length-1])
                this.setState(this.state.detallePreventa)
                this.montoTotalDetalle(this.state.detallePreventa.detalleItem) 

                this.AddDetallePreVenta(detProd[detProd.length-1])
                
            }else{//si ya existe aumenta cantidad en 1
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

    GetPrecioCosto = item =>{
        const listaProducto=this.state.dataProductos.productos
        
        const findItemPrecioCosto= listaProducto.find( findItem =>{    
            return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                && findItem.IdPrecioPlantilla==1)
        })
        if (findItemPrecioCosto && findItemPrecioCosto.Precio) {
            return (findItemPrecioCosto.Precio) 
         }else{
             return 0
         }
    }

    FindPrecioEspecial = item =>{
        const listaProducto=this.state.dataProductos.productos
        
        const findItemPrecioEspecial= listaProducto.find( findItem =>{    
            return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                && findItem.IdPrecioPlantilla==6)
        })
        if (findItemPrecioEspecial && findItemPrecioEspecial.Precio) {
           return (findItemPrecioEspecial.Precio) 
        }else{
            return 0
        }
    }

    FindPrecioFamiliar = item =>{
        const listaProducto=this.state.dataProductos.productos
        
        const findItemPrecioFamiliar= listaProducto.find( findItem =>{    
            return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                && findItem.IdPrecioPlantilla==5)
        })
        if (findItemPrecioFamiliar && findItemPrecioFamiliar.Precio) {
           return (findItemPrecioFamiliar.Precio) 
        }else{
            return 0
        }
    }

    RemoveProductoInList(item){
        
        this.state.dataDetalle.item.splice(this.state.dataDetalle.item.indexOf(item),1)
        this.setState(this.state.dataDetalle)

        this.state.detallePreventa.detalleItem.splice(this.state.detallePreventa.detalleItem.indexOf(item),1)
        this.setState(this.state.dataDetalle)
        this.montoTotalDetalle(this.state.detallePreventa.detalleItem)

        this.RemoveDetallePreVenta(item)

        this.ActualizarStockComprometidoPreventa(item,0-item.Cantidad)
    }

    AgregarCantidadDet(item){

        const Stock=this.StockDisponible(item)

        if (Stock>=1 || this.state.VenderConStock==1){
            const listaItems= this.state.detallePreventa.detalleItem
            const key=listaItems.indexOf(item)

            listaItems[key].Cantidad++

            this.FindPrecioPorMayor(item)

            listaItems[key].Monto=listaItems[key].Cantidad*listaItems[key].Precio
            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(listaItems)

            this.ActualizarDetallePreventa(item)
            this.ActualizarStockComprometidoPreventa(item,1)

        }else{
            notificationStock0(item)
        }
        
    }

    RestarCantidadDet(item){
        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)

        if (listaItems[key].Cantidad>1) {
            listaItems[key].Cantidad--

            listaItems[key].Monto=listaItems[key].Cantidad*listaItems[key].Precio
            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(listaItems)

            this.ActualizarDetallePreventa(item)
            this.ActualizarStockComprometidoPreventa(item,-1)
        }
        
    }

    TraerClientePorDoc = async (DNI) => {
        //console.log(DNI)
        try {
            await fetch(`/api/preVentas/traerCliente/${DNI}`)
            .then(res => res.json())
            .then(data => {
                
                this.setState({
                loading:false,
                //si existe el cliente es = a data[0] y si no, 'no exite'
                dataCliente:data[0]? data[0] : 0/*'No existe en la Base de Datos'*/,
                IdCliente:data[0]? data[0].IdCliente : 0/*'No existe en la Base de Datos'*/,
                /**VACIA LA LISTA DE PRODUCTOS POR CLIENTE PARA LUEGO 
                 * VOLVERLA A LLENAR CON EL NUEVO IDCLIENTE A TRAER
                 */
                StockPorCliente:[]
                });
                this.getProductosPorCliente()
            });
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
              });
        }
    }

    handleCloseModal = () => {
        this.setState({modalClienteIsOpen:false})
    }

    handleClickNuevo = ()=>{
        this.setState({
            modalClienteIsOpen:true,
            itemcliente:{
                ... this.state.itemcliente,
                idcliente: null,
            }
        })
        
    }

    FindPrecioPorMayor = item =>{
        
        const listaProducto=this.state.dataProductos.productos
        
        const findItemPrecioPorMenor= listaProducto.find( findItem =>{    
            return(findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                && findItem.IdPrecioPlantilla==2)
        })
        const findItemPrecioPorMayor= listaProducto.find( findItem =>{    
            return(findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                && findItem.IdPrecioPlantilla==3)
        })
        if (findItemPrecioPorMayor && item.Cantidad>=findItemPrecioPorMayor.CantidadPrecio) {
            item.Precio=findItemPrecioPorMayor.Precio
            item.PrecioVenta=findItemPrecioPorMayor.Precio

        }else{
            item.Precio=findItemPrecioPorMenor.Precio
            item.PrecioVenta=findItemPrecioPorMenor.Precio
        }
    }
    
    InputCantidadDetalleChange = (event,item) => {
        const Stock=this.StockDisponible(item)

        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)
    
        const {value} = event.target;

        // if (Stock>=value || this.state.VenderConStock==1){
            const variacionStock = value - listaItems[key].Cantidad

            listaItems[key].Cantidad=value

            this.FindPrecioPorMayor(item)
            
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

    ActualizarDetallePreventa = item => {

        try {
            fetch(`/api/preVentas/editDet/${item.IdDetallePreventa}`,{
                method:"PUT",
                body: JSON.stringify({
                    IdPreventa:this.state.newPreventaId,
                    IdStock:item.IdStock,
                    IdPresentacion:item.IdPresentacion,
                    Cantidad:item.Cantidad,
                    Monto:this.RestadICBPERMonto(item.IdAfectacionIgv,item.Cantidad,item.Monto),
                    PrecioVenta:this.RestarICBPER(item.IdAfectacionIgv,item.PrecioVenta)
                    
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

    /**************************************************************************** */
    /**ACTUALIZA EL STOCK COMPROMETIDO PREVENTA SEGUN LA VARIACION EN LA CANTIDAD */
    /**************************************************************************** */
    ActualizarStockComprometidoPreventa = ( item,variacionStock ) => {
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


    FindPrecioCosto = item =>{
        //const listaProducto=this.state.dataProductos.productos
        
        /*const findItemPrecioCosto= listaProducto.find( findItem =>{    
            return(findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                && findItem.IdPrecioPlantilla==1)
        })*/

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

    montoTotalDetalle=(items)=>{

        /*******SACAR EL MONTO TOTAL SIN USAR FOR***********/
        const montoTotal = (total, {Monto}) => total + Monto
        
        this.setState({
            totalMonto: items.reduce(montoTotal,0)
        })
        
    }

    /* ************EN LISTA DE PRODUCTOS, STOCK MOSTRAR************ 
     * (STOCK CON COMPROBANTE - STOCK COMPROMETIDO PREVENTA)*/
    /************************************************************ */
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

    NewPreVenta = async() =>{
        //console.log(this.state)
        this.setState({ loading: true, error: null });

        try {
            await fetch("/api/preVentas/add",{
                method: "POST",
                body: JSON.stringify({
                    IdCliente:this.state.IdCliente,
                    Estado:this.state.Estado,
                    IdPuntoVenta:this.state.IdPuntoVenta,
                    Codigo:this.state.Codigo,
                    IdMoneda:this.state.IdMoneda,
                    TipoCambio:this.state.TipoCambio,
                    TasaIGV:this.state.TasaIGV,
                    TasaICBPER:this.state.TasaICBPER,
                    Descuento:this.state.Descuento,
                    Total:this.state.totalMonto,
                    IdModalidadPago:this.state.IdModalidadPago,
                    IdTipoDocumentoSunat:this.state.IdTipoDocumentoSunat,
                    Alias:this.state.Alias
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            }).then(res => res.json())
                .then(data => {//trae el nuevo idpreventa, resultado del stored procedure
                    this.setState({
                        newPreventaId:data
                    })
                    console.log(this.state.newPreventaId)
                })
                .catch(err => console.log(err));
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
    }

    AddDetallePreVenta=(/*newPreventaId*/item)=>{
        //console.log(item)
        this.setState({ loading: true, error: null });
        //const items=this.state.detallePreventa.detalleItem
        //for (let i = 0; i < items.length; i++) { 
            try {
                //poner aqui, si el producto tiene icbper, restarle los 10 de bolsa de impuesto
                fetch("/api/preVentas/addDetalle",{
                    method: "POST",
                    body: JSON.stringify({
                        IdPreventa:this.state.newPreventaId,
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
                .then(data => {//trae el nuevo idpreventa, resultado del stored procedure
                    item.IdDetallePreventa=data
                    this.setState(this.state.detallePreventa)
                /*this.AddDetallePreVenta(this.state.newPreventaId)*/
                })
                .catch(err => console.log(err));
            } catch (error) {
                this.setState({
                    loading: false,
                    error: error
                });
            }   
        //}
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

    RestarImpuestoBolsas = () => {
        const listaItems= this.state.detallePreventa.detalleItem
        let totalMonto=this.state.totalMonto

        for (let i = 0; i < listaItems.length; i++) {
            if (listaItems[i].IdAfectacionIgv==19) {
                totalMonto=totalMonto-(listaItems[i].Cantidad*ICBPER)
                
            }
            
        }

        this.setState({totalMonto:totalMonto})
        return (totalMonto)
    }

    RestarICBPER = (IdAfectacionIgv,precio) => {

        if (IdAfectacionIgv==19) {
            return(precio-ICBPER)
            
        }else{
            return(precio)
        }
    }

    RestadICBPERMonto = (IdAfectacionIgv,cantidad,monto) => {
        if (IdAfectacionIgv==19) {
            return(monto-(cantidad*ICBPER))
            
        }else{
            return(monto)
        }
    }

    GenerarPreVenta = IdPreventa => {

        this.setState({ loading: true, error: null });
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
            .then(data => window.location.reload(true)/*console.log(data)*/)
            .catch(err => console.log(err));
            //window.location.reload(true)
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
    }

    render(){
        
        if (this.state.dataProductos.productos===0){
            return(
                <React.Fragment>
                    <div className="p-5">
                        <div className="row form-group">
                        <input type="text" placeholder="Buscar" value={this.state.buscar}
                            onChange={this.handleChange}/>
                        </div>
                    </div>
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
                return `Error: ${this.state.error.message}`;
            }

            if (filtrarProductos.length===0) {
                return(
                    <React.Fragment>
                    <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="PreVenta"
                        child="Nueva"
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
                                    <div className="row form-group">
                                        {/* TIPOS DE COMPROBANTES DE PAGO */}
                                        <div className="encabezado">
                                            <div className="preventa__tipo--comprobante">
                                                <button
                                                    type="button"
                                                    className={
                                                    this.state.IdTipoDocumentoSunat === 2
                                                        ? "preventa__tipo--comprobante--item--active"
                                                        : "preventa__tipo--comprobante--item"
                                                    }
                                                    value={this.state.IdTipoDocumentoSunat}
                                                    onClick={()=>this.handleTipoComprobante(2)}
                                                >
                                                    Factura
                                                </button>
                                                <button
                                                    type="button"
                                                    className={
                                                        this.state.IdTipoDocumentoSunat === 4
                                                        ? "preventa__tipo--comprobante--item--active"
                                                        : "preventa__tipo--comprobante--item"
                                                    }
                                                    value={this.state.IdTipoDocumentoSunat}
                                                    onClick={()=>this.handleTipoComprobante(4)}
                                                >
                                                    Boleta
                                                </button>
                                                <button
                                                    type="button"
                                                    className={
                                                        this.state.IdTipoDocumentoSunat === 1
                                                        ? "preventa__tipo--comprobante--item--active"
                                                        : "preventa__tipo--comprobante--item"
                                                    }
                                                    value={this.state.IdTipoDocumentoSunat}
                                                    onClick={()=>this.handleTipoComprobante(1)}
                                                >
                                                    Vale
                                                </button>
                                            </div>
                                        </div>
                                        
                                        {/* ***************************** */}
                                        
                                    </div>
                                    <div className="row form-group">
                                        <input type="text" placeholder="Buscar" className="PreVBuscarProducto mr-2" value={this.state.buscar}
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
                                                            No se encontraron coincidencias
                                                        </tbody>
                                                    </table>
                                                </div>      
                                            </div>
                                            <div className="tab-pane fade" id="pills-cliente" role="tabpanel" aria-labelledby="pills-cliente-tab">
                                                <div id="tableProdPreventa2">
                                                    <table className="table table-hover">
                                                        <tbody>
                                                            No se encontraron coincidencias
                                                        </tbody>
                                                    </table>
                                                </div>                 
                                            </div>
                                            <div className="tab-pane fade" id="pills-vendidos" role="tabpanel" aria-labelledby="pills-vendidos-tab">
                                                <div id="tableProdPreventa3">
                                                    <table className="table table-hover">
                                                        <tbody>
                                                            No se encontraron coincidencias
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
                                    className="pagos__boton btn btn-primary"
                                onClick={()=>this.GenerarPreVenta(this.state.newPreventaId)}
                                >
                                Pagar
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
                        child="Nueva"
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
                                    <div className="row form-group">
                                        {/* TIPOS DE COMPROBANTES DE PAGO */}
                                        <div className="encabezado">
                                            <div className="preventa__tipo--comprobante">
                                                {
                                                    this.getBotonTipoComprobante(4,"Boleta")
                                                }
                                                {
                                                    this.getBotonTipoComprobante(2,"Factura")
                                                }
                                                {
                                                    this.getBotonTipoComprobante(1,"Vale")
                                                }
                                                {/* <button
                                                    type="button"
                                                    className={
                                                    this.state.IdTipoDocumentoSunat === 2
                                                        ? "preventa__tipo--comprobante--item--active"
                                                        : "preventa__tipo--comprobante--item"
                                                    }
                                                    value={this.state.IdTipoDocumentoSunat}
                                                    onClick={()=>this.handleTipoComprobante(2)}
                                                >
                                                    Factura
                                                </button>
                                                <button
                                                    type="button"
                                                    className={
                                                        this.state.IdTipoDocumentoSunat === 4
                                                        ? "preventa__tipo--comprobante--item--active"
                                                        : "preventa__tipo--comprobante--item"
                                                    }
                                                    value={this.state.IdTipoDocumentoSunat}
                                                    onClick={()=>this.handleTipoComprobante(4)}
                                                >
                                                    Boleta
                                                </button>
                                                <button
                                                    type="button"
                                                    className={
                                                        this.state.IdTipoDocumentoSunat === 1
                                                        ? "preventa__tipo--comprobante--item--active"
                                                        : "preventa__tipo--comprobante--item"
                                                    }
                                                    value={this.state.IdTipoDocumentoSunat}
                                                    onClick={()=>this.handleTipoComprobante(1)}
                                                >
                                                    Vale
                                                </button> */}
                                            </div>
                                        </div>
                                        
                                        {/* ***************************** */}
                                        
                                    </div>
                                    <div className="row form-group">
                                        <input type="text" placeholder="Buscar" className="PreVBuscarProducto mr-2" value={this.state.buscar}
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
                                    className="pagos__boton btn btn-primary"
                                onClick={()=>this.GenerarPreVenta(this.state.newPreventaId)}
                                >
                                Pagar
                                </button>
                            </div>
                        </div> 
                    </div>  
                    </div>
                 
                </React.Fragment>
            )
        }
    }

}
export default PreVentaAdd