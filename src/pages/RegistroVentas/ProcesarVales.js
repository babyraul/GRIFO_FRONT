import React, { Component } from "react";
import swal from "sweetalert";
import {
  IGV,
  ICBPER,
  TRIBUTO,
  CONTADO,
  IVAP
} from "../../Global";

import { RUC, BOLETA, VALE, FACTURA } from "../../Global.js";
import {notificationPrecioCosto, notificationStock0,
  notificationFacturaRUC, notificationClienteNoExiste,
  notificationStockSinComprobante, notificationCantidadNegativa,
  notificationConfigBoletaRUC, notificationBoletaVarios, 
  notificationDescuentoMayorTotal, notificationDescuentoGratuito,
  notificationPrecioMenorAICBPER} from '../../componentes/Preventas/PreVentaNotify'

import jsPDF from "jspdf";
import { Redirect } from "react-router-dom";
import printTicket from "./Ticket";
import BuscarClientePorDoc from '../../componentes/Preventas/BuscarClientePorDoc'
import DetalleProductoCarrito from '../../componentes/Preventas/DetalleProductoCarrito'
import ModalCliente from '../../componentes/clientes/ClienteModal';
import ClienteNuevo from '../../componentes/clientes/ClientesNuevo';

import ProcesarValesUI from "./ProcesarValesUI";
import ListaProductos from '../../componentes/Preventas/ListaProductos'
import calcularVenta, { setPreciosYDescuento, setValorUnitario } from "../../helpers/calcularVenta.js";

//Header
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import ProcesarValesListCarrito from "./ProcesarValesListCarrito";

class ProcesarVales extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dataProductos: {
        productosVale:[]
    },
    dataProductosPreMostrar: {
      productosVale:[]
  },
    dataProductosMostrar: {
      productosVale:[]
  },
  // datastockproductosVales:{
  //   stockproductosVale:[]
  // },
    loading: true,
    BoletaRuc:"",
    error: null,
    buscar:"",
    Documento:"99999999",
    dataCliente:[],
    IdCliente:"",
    Estado:"GENERANDO",
    Codigo:"ABC",
    IdMoneda: 1,
    TipoCambio: 1,
    TasaIGV: IGV,
    TasaICBPER:ICBPER,
    Descuento:0,
    Total:1,
    IdModalidadPago:1,
    IdTipoDocumentoSunat:4,
    Alias:"",
    Total: 0.0,
    habilitarProcesar:true,
    IdAlmacen:null,
    almacenes:{
      resuts:[]
    },
    RUSS:"",
    filtroTipoStock:4,
    tipoLista:1,
    IdTipoDocumentoSunat:4,
    modalClienteIsOpen:false,
    VenderConStock:1,
    newPreProcesarValeId:"",
    totalMonto:0,
    Gravado:0,
            Inafecto:0,
            ICBPERPreventa:0,
            Exonerado:0,
            IGVPreventa:0,
            Gratuitas:0,
            IVAP:0,
            ISC:0,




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
      Observaciones: null,
      Redirect: null
    };

    // this.handleTipoPago = this.handleTipoPago.bind(this);
    // this.updateMontoPago = this.updateMontoPago.bind(this);
    // this.updateReferenciaPago = this.updateReferenciaPago.bind(this);
    // this.handleTipoComprobante = this.handleTipoComprobante.bind(this);
    // this.handleDescuento = this.handleDescuento.bind(this);
    // this.handlePagar = this.handlePagar.bind(this);
    
    // this.getVenta = this.getVenta.bind(this);
    // this.getTotales = this.getTotales.bind(this);
    // this.setTotalPagado = this.setTotalPagado.bind(this);
    // this.getVuelto = this.getVuelto.bind(this);
    // this.handleDescuentoOnKeyUp = this.handleDescuentoOnKeyUp.bind(this);
    // this.handleSavePDF = this.handleSavePDF.bind(this);
    // this.handleObservaciones = this.handleObservaciones.bind(this);
    // this.setRedirect = this.setRedirect.bind(this);
    // this.handlePrintTicket = this.handlePrintTicket.bind(this);

    //Thonyy
    this.getProductosPorProcesar = this.getProductosPorProcesar.bind(this);
    this.DocChange = this.DocChange.bind(this);
    this.AddProductoInList = this.AddProductoInList.bind(this)
    this.porProcesarChange = this.porProcesarChange.bind(this);
    this.precioUnidadChange = this.precioUnidadChange.bind(this);
    this.RestarCantidadDet = this.RestarCantidadDet.bind(this);
    this.AgregarCantidadDet = this.AgregarCantidadDet.bind(this);
    this.RemoveProductoInList = this.RemoveProductoInList.bind(this);
    // this.InputCantidadPorProcesarChange = this.InputCantidadPorProcesarChange.bind(this)
    this.AgregarCamposList = this.AgregarCamposList.bind(this)
    this.ceroSiNoHayNumeroPorProcesar = this.ceroSiNoHayNumeroPorProcesar.bind(this)
    this.ceroSiNoHayNumeroPrecioUnidad = this.ceroSiNoHayNumeroPrecioUnidad.bind(this)
    this.activar = this.activar.bind(this)
    this.confirmarStock = this.confirmarStock.bind(this)
    this.actualizarStock = this.actualizarStock.bind(this)
    this.cambiarStockPorPresentacion = this.cambiarStockPorPresentacion.bind(this)
  }

  componentDidMount = async () => {
    this.getRUSS();
    this.getAlmacenes()
        .then(()=>{
            this.getProductosPorProcesar();
        })
    this.getConfigBoletasRuc();
    await Promise.all([
        await this.TraerClientePorDoc(this.state.Documento),
    ]).then(()=>this.NewPreProcesarVales())
    // const IdPreventa = this.state.IdPreventa;
    // await this.getPreventa(IdPreventa);
    // await this.getDetallePreventa(IdPreventa);
    // await this.getTotales(this.state.detallePreventa);
    this.intervalo=setInterval(this.getProductosPorProcesar,3000)
  }
//   getProductosVale = async () =>{
//     this.setState({ loading: true, error: null });
//     try {
//         const response = await fetch(`/api/vales/productosVale`);
//         const productos = await response.json();
//         this.setState({
//             loading: false,
//             dataProductos: productos
//         });
//         this.TributosInProductos(this.state.dataProductos.productos)
//     } catch (error) {
//         this.setState({ loading: false, error: error });
//     }
// }
  componentWillUnmount(){
    clearInterval(this.intervalo)
}
getConfigBoletasRuc = async () => {
  this.setState({ loading: true, error: null });
  try {
      /************* 45 = CONFIG. PERMIIR VENDER BOLETA CON RUC ************* */
      const response = await fetch(`/api/preVentas/getConfEmpresa/${45}`);
      const data = await response.json();
      this.setState({BoletaRuc:data[0].Estado})
  } catch (error) {
      this.setState({ loading: false, error: error });
  }
}
NewPreProcesarVales = async() =>{
  //console.log(this.state)
  this.setState({ loading: true, error: null });

  try {
      await fetch("/api/vales/add",{
          method: "POST",
          body: JSON.stringify({
              IdCliente:this.state.IdCliente,
              Estado:this.state.Estado,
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
          .then(data => {
              /**TRAE EL NUEVO IDPREVENTA, RESULTADO DEL STOREDPROCEDURE*/
              this.setState({
                newPreProcesarValeId:data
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
    this.setState({ loading: true, error: null });
    try {
        const response = await fetch(`/api/empresas/getEmpresaByUser`);
        const data = await response.json();
        // console.log(data[0].EsRuss)
        this.setState({RUSS:data[0].EsRuss})
    } catch (error) {
        this.setState({ loading: false, error: error });
    }
}

async getAlmacenes(){
  this.setState({ loading: true, error: null });
  try {
      const response = await fetch("/api/almacenes/AlmacenBySucursal");
      const data = await response.json();
      this.setState({
          loading: false,
          almacenes: data,
          IdAlmacen: data.results[0].IdAlmacen
      });
  } catch (error) {
      this.setState({ loading: false, error: error });
  }
}

getBotonTipoComprobante = (IdTipoDocumentoSunat,NombreDocSunat) => {
  /********LOS BOTONES DE BOLETA Y FACTURA SE MUESTRAN NORMAL**** */
  if (IdTipoDocumentoSunat!=2) {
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
  } else {
      /******PARA EL BOTON FACTURA, SI NO ES RUSS LO MUESTRA, SINO NO MUESTRA NADA**** */
      if (this.state.RUSS=="Inactivo") {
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
}

InputPrecioVentaChange =(event,item)=>{
  const listaItems= this.state.dataProductosMostrar.productosVale
  const key=listaItems.indexOf(item)
  
  const {value } = event.target;
  if (listaItems[key].Tributos.includes(TRIBUTO.ICBPER)) {
    if (value>=ICBPER) {
        listaItems[key].PrecioVenta = parseFloat(value)
        const {
            PrecioVenta,
            Tributos,
            TasaISC,
            Cantidad,
            Gratuito,
            Descuento} = item

        const itemcalculo = {
            PrecioVenta,
            Tributos,
            TasaISC,
            Cantidad,
            Gratuito,
            Descuento}
        // debugger
        const newValorUnitario = setValorUnitario(itemcalculo)
        // debugger
        listaItems[key].ValorUnitario = newValorUnitario

        if (item.mensaje=="") {
            listaItems[key].Total=value*listaItems[key].Cantidad //- listaItems[key].Descuento
            //debugger
            this.setState(this.state.dataProductosMostrar)
            this.montoTotalDetalle(listaItems)
        }
        //debugger
        this.ActualizarDetallePreProcesarVales(listaItems[key])
    }else{
        notificationPrecioMenorAICBPER()
    }
}else{
  if (value>=0){
    listaItems[key].PrecioVenta=parseFloat(value)
    const {
        PrecioVenta,
        Tributos,
        TasaISC,
        Cantidad,
        Gratuito,
        Descuento} = item

    const itemcalculo = {
        PrecioVenta,
        Tributos,
        TasaISC,
        Cantidad,
        Gratuito,
        Descuento}
    
    const newValorUnitario = setValorUnitario(itemcalculo)

    listaItems[key].ValorUnitario = newValorUnitario
    
    if (item.mensaje=="") {
        listaItems[key].Total=value*listaItems[key].Cantidad
        this.setState(this.state.dataProductosMostrar)
        this.montoTotalDetalle(listaItems)
    }
    this.ActualizarDetallePreProcesarVales(listaItems[key])
  }
  else{
      listaItems[key].PrecioVenta=parseFloat(value*-1)
    }
  }
}

montoTotalDetalle=(items)=>{
        
  const lista = items.map(item=>{
    const {
      ValorUnitario,
      PrecioVenta,
      Tributos,
      TasaISC,
      Cantidad,
      Gratuito,
      Descuento,
      IdAfectacionIgv} = item
  return({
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
  
  const PreProcesarVales ={
      Items:lista
  }
  // debugger
  const ventaCalculada = calcularVenta(PreProcesarVales)
  // debugger
  this.setState({
      Gravado:ventaCalculada.Gravadas.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
          }),
      Inafecto:ventaCalculada.Inafectas.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
          }),
      Exonerado:ventaCalculada.Exoneradas.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
          }),
      IGVPreventa:ventaCalculada.IGV.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
          }),
      Gratuitas:ventaCalculada.Gratuitas.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
          }),
      totalMonto:ventaCalculada.Total,
      ICBPERPreventa:ventaCalculada.ICBPER.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
          }),
      IVAP:ventaCalculada.IVAP.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
          }),
      ISC:ventaCalculada.ISC.toLocaleString("en", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
          })
  }
  ,()=>this.ActualizarPreProcesarValesMontoInDB()
  )
}

ActualizarPreProcesarValesMontoInDB() {
  //console.log(this.state.newPreProcesarValeId)
  try {
      fetch(`/api/vales/PreProcesarValesUpdateMonto/${this.state.newPreProcesarValeId}`,{
          method:"PUT",
          body: JSON.stringify({
              Total:this.state.totalMonto
          }),
          headers: {
              Accept: "application/json",
              "Content-Type": "application/json"
          }
      })
      .then(res => res.json())
      .catch(err => console.log(err));
  } catch (error) {
      this.setState({ loading: false, error: error });
  }
}

BotonTipoLista = (tipoLista,NombreTipoLista) => {
  return(
      <React.Fragment>
          <button
              type="button"
              className={
              this.state.tipoLista === tipoLista
              ? "preventa__tipo--comprobante--item--active"
              : "preventa__tipo--comprobante--item"
              }
              value={this.state.tipoLista}
              onClick={()=>this.handleTipoLista(tipoLista)}
          >
              {NombreTipoLista}
          </button>
      </React.Fragment>
  )
  
}

AddProductoInList =async(item)=>{

  //VER SI HAY STOCK DISPONIBLE  
  const Stock=this.StockDisponible(item)

  if (Stock>=1) {
      this.state.dataProductosPreMostrar.productosVale.push(item)
      this.setState(this.state.dataProductosPreMostrar)

      const listaItems= this.state.dataProductosMostrar.productosVale //this.state.detallePreventa.detalleItem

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
                let detProd=this.state.dataProductosPreMostrar.productosVale.map(dp=>({
                  ...dp,
                  // Stock:dp.Stock / dp.TipoCambio, //Aca se hace la conversion por tipo de cambio solo que se va a mostrar en pantalla porProcesar
                  Cantidad:1,
                  PrecioVenta:Math.round(dp.Precio * 100) / 100, 
                  Total:dp.Precio,
                  mensaje:"",
                  IdDetallePreProcesarVale:"",
                  Tributos:dp.Tributos,
                  // SubTotal:0,
                  // añadirProcesar:true, //Este va a evaluar si se procesa el producto o no. (disabled => true)
                }))
                /**SE AGREGA AL STATE SOLO EL ULTIMO ELEMENTO DE DETPROD QUE ES EL ULTIMO AGREGADO** */
                this.state.dataProductosMostrar.productosVale.push(detProd[detProd.length-1])
                this.setState(this.state.dataProductosMostrar)
                this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale) 
                this.AddDetallePreProcesarVales(detProd[detProd.length-1])
                
            }else{//SI YA EXISTE, AUMENTA EN CANTIDAD 1
                findItemArray.Cantidad++
                findItemArray.Total=findItemArray.Cantidad*findItemArray.PrecioVenta
                this.setState(this.state.dataProductosMostrar)
                this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale) 
                 this.ActualizarDetallePreProcesarVales(findItemArray)
                 this.ActualizarStockValePreProcesarVale(item,-1)
            }
      // console.log("aaaaaaaaaa", this.state.dataProductosMostrar)
  }else{
      //notificationStock0(item)
  }
}

ActualizarStockValePreProcesarVale = ( item,variacionStock ) => {
  const listaProducto=this.state.dataProductos.productosVale
  let findStockComprometido=""
      findStockComprometido = listaProducto.find( findItem =>{    
          return(findItem.IdProducto == item.IdProducto && findItem.IdPresentacion == item.IdPresentacion
              && findItem.IdAlmacen == item.IdAlmacen
              && findItem.IdPrecioPlantilla == item.IdPrecioPlantilla)
      }) 
      // console.log(findStockComprometido)   
  try {
      fetch(`/api/vales/editStockValePreProcesarVales/${findStockComprometido.IdStock}`,{
          method:"PUT",
          body: JSON.stringify({
              variacionStock:variacionStock*item.TipoCambio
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

ActualizarDetallePreProcesarVales = async(item) => {

  try {
      await fetch(`/api/vales/editDet/${item.IdDetallePreProcesarVale}`,{
          method:"PUT",
          body: JSON.stringify({
              IdPreProcesarVale:this.state.newPreProcesarValeId,
              IdStock:item.IdStock,
              IdPresentacion:item.IdPresentacion,
              Cantidad:item.Cantidad,
              Total:item.Total,
              PrecioVenta:item.PrecioVenta,
              Precio:item.Precio,
              ValorUnitario:item.ValorUnitario,
              Descuento:item.Descuento,
              Gratuito:item.Gratuito,
              IdAfectacionIgv:item.IdAfectacionIgv
          }),
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json"
          }
      }).then(res => res.json())
      .then(data => console.log(data))
      .catch(err => {console.log(err);this.ActualizarDetallePreProcesarVales(item)})
  } catch (error) {
      this.setState({
          loading: false,
          error: error,
      });
  }
}

AddDetallePreProcesarVales=(item)=>{
  this.setState({ loading: true, error: null });
      try {
          fetch("/api/vales/addDetalle",{
              method: "POST",
              body: JSON.stringify({
                  IdPreProcesarVale:this.state.newPreProcesarValeId,
                  Cantidad:item.Cantidad,
                  Total:item.Total,
                  IdStock:item.IdStock,
                  IdPresentacion:item.IdPresentacion,
                  IdAfectacionIgv:item.IdAfectacionIgv,
                  Descuento:0,
                  PrecioReferencial:item.Precio,
                  PrecioVenta:item.PrecioVenta,
                  TipoCambio:item.TipoCambio,
                  IdAlmacen:item.IdAlmacen,
                  ValorUnitario:item.ValorUnitario
              }),
              headers: {
                  Accept: "application/json",
                  "Content-Type": "application/json"
              }
          }).then(res => res.json())
          .then(data => {
              /*TRAE EL NUEVO IDDETALLEPREVENTA, RESULTADO DEL STOREDPROCEDURE*/
              item.IdDetallePreProcesarVale=data
              this.setState(this.state.dataProductosMostrar)
          })
          .catch(err => console.log(err));
      } catch (error) {
          this.setState({
              loading: false,
              error: error
          });
      }   
   this.ActualizarStockValePreProcesarVale(item,-1)
  
}

RemoveDetallePreProcesarVale = item => {
  this.setState({ loading: true, error: null });

  try {
      fetch(`/api/vales/deleteDetPreProcesarVale/${item.IdDetallePreProcesarVale}`,{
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

RemoveProductoInList(item){
  this.state.dataProductosPreMostrar.productosVale.splice(this.state.dataProductosPreMostrar.productosVale.indexOf(item),1)
  this.setState(this.state.dataProductosPreMostrar)

  this.state.dataProductosMostrar.productosVale.splice(this.state.dataProductosMostrar.productosVale.indexOf(item),1)
  this.setState(this.state.dataProductosPreMostrar)
  this.montoTotalDetalle(this.state.dataProductosMostrar.productosVale)

  this.RemoveDetallePreProcesarVale(item)
  
  this.ActualizarStockValePreProcesarVale(item,item.Cantidad)
}

AgregarCantidadDet(item){

  const Stock=this.StockDisponible(item)

  if (Stock>=1 ){
      const listaItems= this.state.dataProductosMostrar.productosVale
      const key=listaItems.indexOf(item)

      listaItems[key].Cantidad++

      // FindPrecioPorMayor(this.state.dataProductos.productos,item)

      listaItems[key].Total=listaItems[key].Cantidad*listaItems[key].Precio
      this.setState(this.state.detallePreventa)
      this.montoTotalDetalle(listaItems)
      this.ActualizarDetallePreProcesarVales(item)
      this.ActualizarStockValePreProcesarVale(item,-1)

  }else{
      notificationStock0(item)
  }
  
}

RestarCantidadDet(item){
  const listaItems= this.state.dataProductosMostrar.productosVale
  const key=listaItems.indexOf(item)

  if (listaItems[key].Cantidad>1) {
      listaItems[key].Cantidad--

      // FindPrecioPorMayor(this.state.dataProductos.productos,item)

      listaItems[key].Total=listaItems[key].Cantidad*listaItems[key].Precio
      this.setState(this.state.dataProductosMostrar)
      this.montoTotalDetalle(listaItems)

      this.ActualizarDetallePreProcesarVales(item)
      this.ActualizarStockValePreProcesarVale(item,1)
  }
  
}

InputCantidadDetalleChange = (event,item) => {
  // console.log(event.target)
  const Stock=this.StockDisponible(item)

  const listaItems= this.state.dataProductosMostrar.productosVale
  const key=listaItems.indexOf(item)

  const {value} = event.target;

  const variacionStock = value - listaItems[key].Cantidad

  if (value>-0.1) {
      if (Stock>variacionStock) {
          listaItems[key].Cantidad=value

          // FindPrecioPorMayor(this.state.dataProductos.productos,item)
          // listaItems[key].PrecioVenta=listaItems[key].PrecioVenta.toLocaleString("en", {
          //     minimumFractionDigits: 2,
          //     maximumFractionDigits: 2
          //     })  
          listaItems[key].Total=value*listaItems[key].PrecioVenta

          this.setState(this.state.dataProductosMostrar)
          this.montoTotalDetalle(listaItems)
              this.ActualizarDetallePreProcesarVales(listaItems[key])
              this.ActualizarStockValePreProcesarVale(listaItems[key],0-variacionStock)

      }else{
          notificationStock0(item)
      }
  }else{
      notificationCantidadNegativa()
  }

};

  handleChange = (e) => {
    this.setState({
        buscar: e.target.value
    });
}
   getProductosPorProcesar = async() => {
    this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/vales/productosVale`);
            const data = await response.json();
            console.log(data)
            this.setState({
              loading: false,
                dataProductos: data
            });
            
            // this.AgregarCamposList(data.productosVale)
            await this.TributosInProductos(data.productosVale)
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
  }

  /********************************************* */
    /**CALCULAR EL PRECIO CON IGV SI CORRESPONDE** */
    /********************************************* */
    TributosInProductos = async(productos) =>{
      for (let i = 0; i < productos.length; i++) {
          productos[i].Tributos = JSON.parse(productos[i].Tributos)
          const itemCalculado = setPreciosYDescuento(productos[i])
          productos[i].Precio = itemCalculado.PrecioVenta
          productos[i].Gratuito = parseInt(productos[i].Gratuito) 
      }
      // console.log(productos)
      this.setState(this.state.dataProductos)
  }


  confirmarStock = async() => {
    this.setState({ loading: true, error: null });
    try {
        const response = await fetch(`/api/vales/confirmarStockVales`);
        const data = await response.json();
        this.setState({
          datastockproductosVales: data
        });
        //console.log(this.state.datastockproductosVales); //El que va a tener los nuevos stocks
        this.actualizarStock()
    } catch (error) {
        this.setState({ loading: false, error: error });
    }
  }
  actualizarStock = () => {
    let posicion = -1
    const listaItems= this.state.dataProductos.productosVale

    this.state.dataProductosMostrar.productosVale.map(item => { //Recorre la lista de productos que se muestra
      posicion = posicion + 1 //Para seleccionar los productos de la lista que no se muestra per oque es la base para los calculos
      if(item.porProcesar >= 0){ //Se va a actualizar el stock de todos los productos
        //console.log(item.NombreProducto," - ",item.NombrePresentacion)
        this.state.datastockproductosVales.stockproductosVale.map(item2 => { //Recorre la lista de los nuevos stock por productos
          if(this.state.dataProductos.productosVale[posicion].IdProducto == item2.IdProducto //Se hace la comparacion del stock nuevo con el stock de la lista no visible (que se usa para hacer los calculos)
            && this.state.dataProductos.productosVale[posicion].IdPresentacion == item2.IdPresentacion 
            && this.state.dataProductos.productosVale[posicion].IdPrecioPlantilla == item2.IdPrecioPlantilla
            && this.state.dataProductos.productosVale[posicion].IdStock == item2.IdStock
            && this.state.dataProductos.productosVale[posicion].IdAlmacen == item2.IdAlmacen){

                if(this.state.dataProductos.productosVale[posicion].Stock == item2.Stock){ //Evaluar si ha cambiado el stock en la lista no visible o no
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
                  this.setState( this.state.dataProductos )

                }
          }
        })
      }
    })
    this.setState({
      habilitarProcesar: false //Hidden=false
    })
  }
  
  AgregarCamposList = async(filtrarProductos, item) => {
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
    },()=>{
        if (this.state.Documento.length==8 || this.state.Documento.length==11) {
            this.TraerClientePorDoc(this.state.Documento)
            if (this.state.Documento.length==8) {
                this.handleTipoComprobante(4)
            }
        }
    });
}

handleTipoComprobante(IdTipoDocumentoSunat) {
  /******FACTURA SE PUEDE CON RUC, BOLETA/VALE CON AMBOS********* */
  switch (IdTipoDocumentoSunat) {
      case 2:
          if (this.state.Documento.length===11 && this.state.IdCliente!=0) {
              this.setState({
                  IdTipoDocumentoSunat: IdTipoDocumentoSunat,
                  // filtroTipoStock:1,
                  // checkfiltroTipoStock:true
              });
          }else{
              notificationFacturaRUC()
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
          loading:false,
          /**SI EXISTE EL CLIENTE ES = A DATA[0] Y SI NO, ES 0*/
          dataCliente:data[0]? data[0] : 0,
          IdCliente:data[0]? data[0].IdCliente : 0,
          /**VACIA LA LISTA DE PRODUCTOS POR CLIENTE PARA LUEGO 
           * VOLVERLA A LLENAR CON EL NUEVO IDCLIENTE A TRAER
           */
          });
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
saveClienteInProcesarVale = async(cliente) => {
  console.log(this.state.newPreProcesarValeId)
  try {
    await fetch(`/api/vales/saveCliente/${this.state.newPreProcesarValeId}`, {
      method:"PUT",
      body: JSON.stringify({
          IdCliente:cliente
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
    if(item.SubTotal != 0){ //En caso que un producto se pueda seleccionar con precio 0.
      //console.log(item)
      temp = item.SubTotal + temp
    }
  })
  this.setState({
    Total: temp
  })
  // console.log("this.state.dataProductosMostrar - ",this.state.dataProductosMostrar)
}

porProcesarChange = (event,item) => {
  const listaItems= this.state.dataProductosMostrar.productosVale
  const key=listaItems.indexOf(item)
  // console.log("key: ",key," - event.target: ",event.target.value)
  listaItems[key].porProcesar = event.target.value 
  listaItems[key].SubTotal = event.target.value * listaItems[key].precioUnidad
  listaItems[key].Stock = (this.state.dataProductos.productosVale[key].Stock / this.state.dataProductos.productosVale[key].TipoCambio) - (event.target.value) //dataProducto no va a cambiar porque se ha hecho una copia que es dataProductosMostrar
  this.setState( this.state.dataProductosMostrar )
  
  
}
precioUnidadChange = (event,item) => {
  const listaItems= this.state.dataProductosMostrar.productosVale
  const key=listaItems.indexOf(item)
  // console.log("key: ",key," - event.target: ",event.target.value)
  listaItems[key].precioUnidad = event.target.value
  listaItems[key].SubTotal = event.target.value * listaItems[key].porProcesar
  this.setState( 
    this.state.dataProductosMostrar,
    )
  // console.log(event.target)
}

ceroSiNoHayNumeroPorProcesar = (e,item) => { // ON BLUR del campo (porProcesar)
  const listaItems= this.state.dataProductosMostrar.productosVale
  const key=listaItems.indexOf(item)
  // console.log("listaItems[key]", listaItems[key])

  if(e.target.value == null || e.target.value == '' || e.target.value > this.state.dataProductos.productosVale[key].Stock || e.target.value <= 0){
    e.target.value = 0
    listaItems[key].porProcesar = 0
    listaItems[key].precioUnidad = this.state.dataProductos.productosVale[key].Precio
    listaItems[key].añadirProcesar = true 
    listaItems[key].Stock = (this.state.dataProductos.productosVale[key].Stock / this.state.dataProductos.productosVale[key].TipoCambio) 
    listaItems[key].SubTotal = 0
  } else { //si cumple y esta listo para push a la lista para procesar
    this.cambiarStockPorPresentacion(e.target.value,listaItems[key].TipoCambio , item)
    listaItems[key].añadirProcesar = false
  }
  this.calcularTotal();
  this.setState( this.state.dataProductosMostrar)
}

cambiarStockPorPresentacion = (porProcesar, tipoCambio, item) => {
  //Evaluar si el tipo de cambio es menor o mayor, si es menor lo que ya esta, si es amayor falta

  // console.log(porProcesar, " ", item)
  this.state.dataProductosMostrar.productosVale.map(producto => {
    if(producto.IdProducto == item.IdProducto && producto.IdStock == item.IdStock && producto.IdTipoStock == 4 && item.IdPrecioPlantilla == 4 && producto.IdAlmacen == item.IdAlmacen && producto.IdPresentacion != item.IdPresentacion && producto.IdPresentacion < item.IdPresentacion){
      producto.Stock = (producto.Stock / producto.TipoCambio) - (porProcesar * tipoCambio)
    }
    this.setState(  this.state.dataProductosMostrar )
  })
}

ceroSiNoHayNumeroPrecioUnidad = (e,item) => { // ON BLUR del campo (precioUnidad)
  const listaItems= this.state.dataProductosMostrar.productosVale
  const key=listaItems.indexOf(item)
  // console.log("listaItems[key]", listaItems[key])

  if(e.target.value == null || e.target.value == '' || e.target.value < 0){
    e.target.value = 0
    listaItems[key].precioUnidad = this.state.dataProductos.productosVale[key].Precio
    listaItems[key].SubTotal = 0
    this.setState( this.state.dataProductosMostrar)
  } else {
    this.calcularTotal();
  }
  
}
activar = (e,item) => {
  return true
}
handleCloseModal = () => {
  this.setState({modalClienteIsOpen:false})
}
StockDisponible=producto=>{
  // console.log(producto.Stock)
  return (producto.Stock / producto.TipoCambio) 
}

async handleGenerarPreProcesarVales(IdPreProcesarVale){

  if (this.state.BoletaRuc==1) {
      if (this.state.dataCliente.IdTipoDocumento==RUC && this.state.IdTipoDocumentoSunat==BOLETA) {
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
              }
      } else {
          this.GenerarPreProcesarVales(IdPreProcesarVale)
      }
    } else {
      if (this.state.dataCliente.IdTipoDocumento==RUC && this.state.IdTipoDocumentoSunat==BOLETA) {
          notificationConfigBoletaRUC()
      } else {
          this.GenerarPreProcesarVales(IdPreProcesarVale)
      }
  }
  
}

GenerarPreProcesarVales = async(IdPreProcesarVale) => {
  console.log(IdPreProcesarVale)
  this.setState({ loading: true, error: null });
  if (this.state.IdCliente!=0) {
      if (this.state.dataCliente.NroTipoDocumento=="99999999" 
          && this.state.IdTipoDocumentoSunat==BOLETA && this.state.totalMonto>=700) {
          notificationBoletaVarios()
      }else{
          try {
              fetch(`/api/vales/GenerarPreProcesarVale/${IdPreProcesarVale}`,{
                  method:"PUT",
                  body: JSON.stringify({
                      Estado:"GENERADO",
                      IdCliente:this.state.IdCliente,
                      Total:this.state.totalMonto,
                      Alias:this.state.Alias,
                      IdTipoDocumentoSunat:this.state.IdTipoDocumentoSunat,
                  }),
                  headers: {
                      Accept: "application/json",
                      "Content-Type": "application/json"
                  }
              })
              .then(res => res.json())
              .then(async(respuesta) => {
                  this.setState({
                      Estado:"GENERADO"
                  })
                  // console.log(respuesta)
                  const ventacalculada = await this.calcularVenta(respuesta) //Descuento = Input Descuento
                  // console.log("ventacalculada ", ventacalculada)
                  this.registrarVenta(ventacalculada)
                  
              }) // /pagos/${IdPreProcesarVale}
              .catch(err => console.log(err));
              
          } catch (error) {
              this.setState({
                  loading: false,
                  error: error
              });
          }
      }
  }else{
      notificationClienteNoExiste()
  }
}

async registrarVenta(ventaCalculada) {
  console.log(this.state.IdTipoDocumentoSunat)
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
      TasaIVAP: ventaCalculada.TasaIVAP
    }),
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json"
    }
  })
    .then(this.setState({ isLoading: false }))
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
        const [{ IdRegistroVenta }] = table_data;

        this.setState({ IdRegistroVenta: IdRegistroVenta });

      //   this.registrarPago(IdRegistroVenta);

          await this.saveDetalleVenta(ventaCalculada, IdRegistroVenta);

          Promise.all([
            this.getVenta(IdRegistroVenta),
            this.getDetalleVenta(IdRegistroVenta),
            this.handleEnviarVenta(IdRegistroVenta)
          ]);

        //this.props.history.push('/gestionpreventas')
      }
    })
    .catch(error => {
      console.log(error);
      this.setState({ error, isLoading: false });
    });
}

async handleEnviarVenta(IdRegistroVentas) {
  await  this.sendxml(IdRegistroVentas);

}

async sendxml(IdRegistroVentas){
  console.log(IdRegistroVentas)
try {
 const response = await fetch(`/api/configFactElectronica/ce/${IdRegistroVentas}`);
 const xmlresponse = await response.json();
 console.log(xmlresponse)
 this.setState({ xmlresponse: xmlresponse.respuesta, isLoading: false });
 return xmlresponse;
} catch (error) {
 this.setState({ error, isLoading: false });
}
}

async getVenta(IdRegistroVenta) {
  await fetch(`/api/ventas/get/${IdRegistroVenta}`)
    .then(response => response.json())
    .then(
      Venta =>
        this.setState({
          Venta: Venta.respuesta[0],
          isLoading: false
        }),
      swal("¡CORRECTO!", "Venta Registrada", "success")
    )

    .catch(error => this.setState({ error, isLoading: false }));
}
async getDetalleVenta(IdRegistroVenta) {    

  await fetch(`/api/ventas/detalles/${IdRegistroVenta}`)
    .then(response => response.json())
    .then(DetallesVenta =>
      this.setState({
        DetallesVenta: DetallesVenta.respuesta,
        isLoading: false
      })
      
    )
    .catch(error => this.setState({ error, isLoading: false }));
    this.props.history.push(`/procesarvales/PreProcesarValesList`)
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

  console.log("saveDetalleVenta - ",Items);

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
    this.setState({ error, isLoading: false });
  }
}

calcularVenta = async(respuesta) => {
    
  // const TasaIGV = this.state.TasaIGV;
  // const TasaICBPER = this.state.TasaICBPER;
  // const TasaIVAP = this.state.IVAP;

  // let datosParaCalculo = {
  //   Descuento,
  //   TasaIGV,
  //   TasaICBPER,
  //   TasaIVAP,
  //   Items:this.state.detallePreProcesarVale.productosVale.map(item => {
  //     return {
  //       ValorUnitario: item.ValorUnitario,
  //       Cantidad: item.Cantidad,
  //       Descuento: item.Descuento,
  //       Tributos: JSON.parse(item.Tributos),
  //       TasaISC: item.TasaIsc,
  //       IdStock: item.IdStock,
  //       PrecioReferencial: item.PrecioReferencial,
  //       IdAfectacionIgv: item.IdAfectacionIgv,
  //       IdPresentacion: item.IdPresentacion,
  //       TipoCambio: item.TipoCambio,
  //       Gratuito: item.Gratuito
  //     };
  //   })
  // };

  // console.log(datosParaCalculo);
  // const venta = calcularVenta(datosParaCalculo);
  // aquiii  
      const TasaIGV = respuesta.respuesta[0].TasaIGV;
      const TasaICBPER = respuesta.respuesta[0].TasaICBPER;
      const TasaIVAP = IVAP;
      const Descuento = 0;
      console.log("this.state.dataProductosMostrar.productosVale ", this.state.dataProductosMostrar.productosVale)

  const datosParaCalculo ={
      Descuento,
      TasaIGV,
      TasaICBPER,
      TasaIVAP,
      Items: this.state.dataProductosMostrar.productosVale.map(detalle=>{
        // console.log({...detalle})
          return{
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
  // debugger
  // console.log("antes calcularVenta - ",datosParaCalculo);
  const venta = calcularVenta(datosParaCalculo)
  // console.log("despues calcularVenta - ",venta);
//   const lista = this.state.dataProductosPreMostrar.productosVale.map(item=>{
//     const {
//         ValorUnitario,
//         PrecioVenta,
//         Tributos,
//         TasaISC,
//         IdStock,
//         PrecioReferencial,
//         IdPresentacion,
//         Cantidad,
//         Gratuito,
//         Descuento,
//         TipoCambio,
//         IdAfectacionIgv} = item
//     return({
//         ValorUnitario,
//         PrecioVenta,
//         Tributos,
//         TasaISC,
//         IdStock,
//         PrecioReferencial,
//         Cantidad,
//         IdPresentacion,
//         Gratuito,
//         TipoCambio,
//         Descuento,
//         IdAfectacionIgv
//     })
// })

// const Preventa ={
//     Items:lista
// }
// // debugger
// const ventaCalculada = calcularVenta(Preventa)

  
  return venta;
}

// InputCantidadPorProcesarChange = (event,item) => {
//   // const Stock=this.StockDisponible(item)
//   console.log("holis")
//   const listaItems= this.state.dataProductos.productosVale
//   const key=listaItems.indexOf(item)
//   console.log("key: ",key," - event.target: ",event.target)
//   // const {value} = event.target;

//   // const variacionStock = value - listaItems[key].Cantidad

//   // if (value>0) {
//   //     if (Stock>variacionStock || this.state.VenderConStock==1) {
//   //         listaItems[key].Cantidad=value

//   //         FindPrecioPorMayor(this.state.dataProductos.productos,item)
              
//   //         listaItems[key].Total=value*listaItems[key].PrecioVenta

//   //         this.setState(this.state.detallePreventa)
//   //         this.montoTotalDetalle(listaItems)
              
//   //             this.ActualizarDetallePreventa(listaItems[key])
//   //             this.ActualizarStockComprometidoPreventa(listaItems[key],variacionStock)

//   //     }else{
//   //         notificationStock0(item)
//   //     }
//   // }else{
//   //     notificationCantidadNegativa()
//   // }

// };

//   async setTotalPagado(Pagos) {
//     let pagado = await Pagos.map(pago => {
//       if (pago.Monto > 0) {
//         return round(pago.Monto, 2);
//       } else {
//         return 0.0;
//       }
//     });

//     let reducer_pagos = (totalpagos, pagado) => totalpagos + pagado;

//     this.setState({
//       TotalPagado: round(pagado.reduce(reducer_pagos), 2)
//     });
//   }

//   async getVuelto() {
//     if (this.state.TotalPagado > this.state.Total) {
//       let vuelto = (await this.state.TotalPagado) - this.state.Total;
//       this.setState({
//         Vuelto: round(vuelto, 2)
//       });
//     } else {
//       this.setState({
//         Vuelto: 0.0
//       });
//     }
//   }

//   async getTotales(Items) {
//     //ICBPER
//     let icbper = await Items.map(item => {
//       if (item.IdAfectacionIgv === 19) {
//         return item.Cantidad * ICBPER;
//       } else {
//         return 0.0;
//       }
//     });

//     await this.setState({
//       ICBPERArray: icbper
//     });

//     let reducer_icbper = (totalicbper, icbper) => totalicbper + icbper;

//     this.setState({
//       TotalICBPER: round(icbper.reduce(reducer_icbper), 2)
//     });

//     //IGV
//     let igv = await Items.map(item => {
//       if (item.IdAfectacionIgv <= 8 || item.IdAfectacionIgv === 19) {
//         return item.PrecioVenta * item.Cantidad * IGV;
//       } else {
//         return 0.0;
//       }
//     });

//     await this.setState({
//       IGVs: igv
//     });

//     let reducer_igv = (totaliigv, igv) => totaliigv + igv;

//     this.setState({
//       TotalIGV: round(igv.reduce(reducer_igv), 2)
//     });

//     //Gravadas
//     let gravadas = await Items.map(item => {
//       if (item.IdAfectacionIgv <= 8 || item.IdAfectacionIgv === 19) {
//         return item.Cantidad * item.PrecioVenta;
//       } else {
//         return 0.0;
//       }
//     });

//     this.setState({
//       Gravadas: gravadas
//     });

//     let reducer_gravadas = (totalgravadas, gravadas) =>
//       totalgravadas + gravadas;

//     this.setState({
//       TotalGravadas: round(
//         gravadas.reduce(reducer_gravadas) - this.state.TotalIGV,
//         2
//       )
//     });

//     //Exoneradas
//     let exoneradas = await Items.map(item => {
//       if (item.IdAfectacionIgv >= 9 && item.IdAfectacionIgv <= 10) {
//         return item.Cantidad * item.PrecioVenta;
//       } else {
//         return 0.0;
//       }
//     });

//     await this.setState({
//       Exoneradas: exoneradas
//     });

//     let reducer_exoneradas = (totalexoneradas, exoneradas) =>
//       totalexoneradas + exoneradas;

//     this.setState({
//       TotalExoneradas: round(exoneradas.reduce(reducer_exoneradas), 2)
//     });

//     //Inafectas
//     let inafectas = await Items.map(item => {
//       if (item.IdAfectacionIgv >= 11 && item.IdAfectacionIgv <= 17) {
//         return item.Cantidad * item.PrecioVenta;
//       } else {
//         return 0.0;
//       }
//     });

//     await this.setState({
//       Inafectas: inafectas
//     });

//     let reducer_inafectas = (totalinafectas, inafectas) =>
//       totalinafectas + inafectas;

//     this.setState({
//       TotalInafectas: round(inafectas.reduce(reducer_inafectas), 2)
//     });

//     //Total
//     const subtotales = await Items.map(item => {
//       return item.Cantidad * item.PrecioVenta;
//     });

//     await this.setState({
//       Subtotales: subtotales
//     });
//     let reducer = (total, subtotales) => total + subtotales;

//     this.setState({
//       Total: round(subtotales.reduce(reducer) + this.state.TotalICBPER, 2)
//     });
//   }

//   async getPreventa(IdPreventa) {
//     try {
//       const response = await fetch(
//         `/api/gestionPreventas/preventa/${IdPreventa}`
//       );
//       const preventa = await response.json();
//       this.setState({
//         preventa: preventa.respuesta[0],
//         isLoading: false,
//         TipoComprobante:
//           preventa.respuesta[0].TipoDocumentoCliente === RUC
//             ? 2
//             : preventa.respuesta[0].TipoDocumentoCliente === DNI &&
//               preventa.respuesta[0].IdTipoDocumentoSunat === FACTURA
//             ? BOLETA
//             : preventa.respuesta[0].TipoDocumentoCliente === DNI &&
//               preventa.respuesta[0].IdTipoDocumentoSunat !== FACTURA
//             ? preventa.respuesta[0].IdTipoDocumentoSunat
//             : null
//       });
//     } catch (error) {
//       this.setState({ error, isLoading: false });
//     }
//   }

//   async getDetallePreventa(IdPreventa) {
//     await fetch(`/api/gestionPreventas/detallepreventa/${IdPreventa}`)
//       .then(response => response.json())
//       .then(detallePreventa =>
//         this.setState({
//           detallePreventa: detallePreventa.respuesta,
//           isLoading: false
//         })
//       )
//       .catch(error => this.setState({ error, isLoading: false }));
//   }
//   handleTipoPago(IdTipoPago) {
//     return () => this.addDetallePago(IdTipoPago);
//   }

//   addDetallePago(IdTipoPago) {
//     this.setState({
//       Pagos: [
//         ...this.state.Pagos,
//         {
//           IdTipoPago,
//           Monto: null,
//           Referencia: null
//         }
//       ]
//     });
//   }

//   async updateMontoPago(Index, Monto) {
//     let Pagos = [...this.state.Pagos];
//     Pagos[Index].Monto = await Monto;
//     this.setState({
//       Pagos: Pagos
//     });
//     await this.setTotalPagado(this.state.Pagos);
//     await this.getVuelto();
//   }
//   updateReferenciaPago(Index, Referencia) {
//     let Pagos = [...this.state.Pagos];
//     Pagos[Index].Referencia = Referencia;
//     this.setState({
//       Pagos: Pagos
//     });
//   }

//   handleTipoComprobante(IdTipoDocumentoSunat) {
//       switch (IdTipoDocumentoSunat) {
//         case 2:
//             if (this.state.Documento.length===11 && this.state.IdCliente!=0) {
//                 this.setState({
//                     IdTipoDocumentoSunat: IdTipoDocumentoSunat,
//                     filtroTipoStock:4,
//                     checkfiltroTipoStock:true
//                 });
//             }else{
//                 notificationFacturaRUC()
//             }
//         break;
//         case 4:
//             this.setState({
//                 IdTipoDocumentoSunat: IdTipoDocumentoSunat,
//                 filtroTipoStock:4,
//                 checkfiltroTipoStock:true
//             });
//         break;
//         default:
//             this.setState({
//                 IdTipoDocumentoSunat: IdTipoDocumentoSunat
//             });
//         break;
//     }
//   }
//   async handleDescuento(e) {
//     this.setState({
//       Descuento: e.target.value
//     });
//     await this.getTotales(this.state.detallePreventa);
//   }

//   handleTipoLista(tipoLista){
//     this.setState({
//         tipoLista:tipoLista
//     })
// }

//   async handleObservaciones(e) {
//     this.setState({
//       Observaciones: e.target.value
//     });
//   }

//   async handleDescuentoOnKeyUp(e) {
//     let total = this.state.Total;
//     this.setState({
//       Total: round(total - e.target.value, 2)
//     });
//     await this.getVuelto();
//   }

//   handlePagar(e) {
//     e.preventDefault();
//     this.setState({
//       loading: true,
//       error: null
//     });
//     try {
//       if (
//         this.state.TotalPagado < this.state.Total &&
//         this.state.preventa.IdModalidadPago === CONTADO
//       ) {
//         swal("ERROR", "Monto Pagado menor al Monto a Pagar", "error");
//       } else {
//         this.registrarVenta();
//       }

//       this.setState({
//         loading: false
//       });
//     } catch (error) {
//       this.setState({
//         loading: false,
//         error: error
//       });
//     }
//   }
//   async registrarVenta() {
//     await fetch("/api/ventas/new", {
//       method: "POST",
//       body: JSON.stringify({
//         IdPreventa: this.state.preventa.IdPreventa,
//         IdTipoComprobante: this.state.TipoComprobante,
//         DescuentoTotal: this.state.Descuento || 0.00,
//         Vuelto: this.state.Vuelto || 0.00,
//         Observacion: this.state.Observaciones
//       }),
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json"
//       }
//     })
//       .then(this.setState({ isLoading: false }))
//       .then(response => response.json())
//       .then(async responseData => {
//         const [[table_data], [header]] = responseData;
//         let error = false;
//         if (header._estado) error = header._estado;
//         else if (header._estadoRegistroVentas !== true)
//           error = header._estadoRegistroVentas;
//         if (error) {
//           swal("ERROR", error, "error");
//         } else {
//           const [{ IdRegistroVenta }] = table_data;

//           this.setState({ IdRegistroVenta: IdRegistroVenta });
//           await Promise.all([
//             this.registrarPago(IdRegistroVenta),
//             this.getVenta(IdRegistroVenta),
//             this.getDetalleVenta(IdRegistroVenta)
//           ]);

//           //this.props.history.push('/gestionpreventas')
//         }
//       })
//       .catch(error => {
//         console.log(error);
//         this.setState({ error, isLoading: false });
//       });
//   }

//   async getVenta(IdRegistroVenta) {
//     var IdRegistroVenta = this.state.IdRegistroVenta;

//     await fetch(`/api/ventas/get/${IdRegistroVenta}`)
//       .then(response => response.json())
//       .then(
//         Venta =>
//           this.setState({
//             Venta: Venta.respuesta[0],
//             isLoading: false
//           }),
//         swal("¡CORRECTO!", "Venta Registrada", "success")
//       )

//       .catch(error => this.setState({ error, isLoading: false }));
//   }
//   async getDetalleVenta(IdRegistroVenta) {
//     var IdRegistroVenta = this.state.IdRegistroVenta;

//     await fetch(`/api/ventas/detalles/${IdRegistroVenta}`)
//       .then(response => response.json())
//       .then(DetallesVenta =>
//         this.setState({
//           DetallesVenta: DetallesVenta.respuesta,
//           isLoading: false
//         })
//       )
//       .catch(error => this.setState({ error, isLoading: false }));
//   }

  
//   registrarPago(IdRegistroVenta) {
    
//     const DetallesPagos = this.state.Pagos.map(pago => {
//       return [
//         IdRegistroVenta,
//         pago.IdTipoPago,
//         Number(pago.Monto),
//         "PAGADO",
//         pago.Referencia
//       ];
//     });
//     if(this.state.TipoComprobante !== VALE){  
//     fetch("/api/pagos/new", {
//       method: "POST",
//       body: JSON.stringify({
//         DetallesPagos
//       }),
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json"
//       }
//     })
//       .then(this.setState({ isLoading: false }))
//       .then(response => response.json())
//       .then(responseData => {
//         const [[table_data], [header]] = responseData;
//         let error = false;
//         if (header._estado) error = header._estado;
//         else if (header._estadoRegistroVentas !== true)
//           error = header._estadoRegistroVentas;
//         if (error) {
//           swal("ERROR", error, "error");
//         }
//       })
//       .catch(error => {
//         console.log(error);
//         this.setState({ error, isLoading: false });
//       });
//   }else{

//     fetch("/api/pagos/vale/new", {
//       method: "POST",
//       body: JSON.stringify({
//         DetallesPagos
//       }),
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json"
//       }
//     })
//       .then(this.setState({ isLoading: false }))
//       .then(response => response.json())
//       .then(responseData => {
//         const [[table_data], [header]] = responseData;
//         let error = false;
//         if (header._estado) error = header._estado;
//         else if (header._estadoRegistroVentas !== true)
//           error = header._estadoRegistroVentas;
//         if (error) {
//           swal("ERROR", error, "error");
//         }
//       })
//       .catch(error => {
//         console.log(error);
//         this.setState({ error, isLoading: false });
//       });

//   }

// }
//   async handleSavePDF() {
//     let doc = await new jsPDF({});
//     var pageHeight =
//       doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
//     var pageWidth =
//       doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
//     doc.setFontSize(14);
//     doc.text(
//       this.state.Venta.TipoComprobante +
//         " " +
//         this.state.Venta.Serie +
//         "-" +
//         this.state.Venta.NumeroComprobante,
//       90,
//       10
//     );
//     doc.text(this.state.Venta.RazonSocial, 70, 20);
//     doc.autoTable({
//       body: this.state.DetallesVenta,
//       startY: 120,
//       columns: [
//         { header: "CANTIDAD", dataKey: "Cantidad" },
//         { header: "PRODUCTO", dataKey: "NombreProducto" },
//         { header: "PRESENTACIÓN", dataKey: "NombrePresentacion" },
//         { header: "PRECIO", dataKey: "PrecioVenta" },
//         { header: "IMPORTE", dataKey: "Importe" }
//       ],
//       theme: "plain"
//     });
//     doc.setFontSize(10);
//     doc.setFontType("italic");
//     doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");

//     doc.autoPrint();
//     window.open(doc.output("bloburl"), "_blank");

//     doc.save(
//       this.state.Venta.Serie + "-" + this.state.Venta.NumeroComprobante + ".pdf"
//     );
//   }

//   setRedirect(ruta) {
//     this.setState({
//       Redirect: ruta
//     });
//   }

//   async handlePrintTicket() {
//     printTicket(this.state.DetallesVenta, this.state.Venta);
//   }
  setActiveInputDoc = () => {

  }
  render() {
    
    if (this.state.Redirect) {
      return (
        <Redirect
          to={{
            pathname: this.state.Redirect,
            from: this.props.location
          }}
        />
      );
    }

    let filtrarProductos = this.state.dataProductos.productosVale.filter((Listproductos) => {
      //Aca va el if para traert precio vale y si no existe, traer el precio menor
      // if (Listproductos.IdPrecioPlantilla == 4){
        return (
            Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
            .concat(Listproductos.CodigoBarras).concat(Listproductos.Codigo)
            .toLowerCase().includes(this.state.buscar.toLowerCase()) 
            //Listproductos.IdPrecioPlantilla == 4 //Listproductos.IdTipoStock == 4 &&Listproductos.IdAlmacen == this.state.IdAlmacen && Listproductos.IdPrecioPlantilla == 4 
        )
      // } 
      // else {
      //   return (
      //     Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
      //     .concat(Listproductos.CodigoBarras).concat(Listproductos.Codigo)
      //     .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
      //     Listproductos.IdPrecioPlantilla == 4 //Listproductos.IdTipoStock == 4 && Listproductos.IdAlmacen == this.state.IdAlmacen && Listproductos.IdPrecioPlantilla == 2
      //   )
      // }
  })
 console.log("filtrarProductos", filtrarProductos) 
    return (
      
      <div>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Vales"
          child="Procesar"
        />
        <div className="p-4">
                    <div className="row">
                        <div className="col-12">
                            <div className="row form-group ml-1">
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

                                    <ProcesarValesListCarrito
                                        dataProductosMostrar={this.state.dataProductosMostrar} //
                                        InputCantidadDetalleChange={this.InputCantidadDetalleChange}
                                        handleOpenModalDescuento={this.handleOpenModalDescuento}//
                                        InputPrecioVentaChange={this.InputPrecioVentaChange}
                                        setActiveInput={this.setActiveInput}
                                        AgregarCantidadDet={this.AgregarCantidadDet}
                                        RestarCantidadDet={this.RestarCantidadDet}
                                        RemoveProductoInList={this.RemoveProductoInList}
                                        FindPrecioCosto = {this.FindPrecioCosto}
                                        PrecioChange = {this.PrecioChange}
                                    /> 
                                     
                                </div>
                                <div className="col-5">
                                    {/* <div className="collapse" id="collapseTecladoNumeros">
                                        {/* <Keyboard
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
                                    </div> */}
                                    <div className="row form-group encabezadoPV">
                                        {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                        <div className="preventa__tipo--comprobante">
                                            { this.getBotonTipoComprobante(FACTURA,"Factura") }
                                            { this.getBotonTipoComprobante(BOLETA,"Boleta") }
                                        </div>
                                        {/* ***************************** */}
                                    
                                    <div className="row form-group">
                                        <input type="text" placeholder="Buscar Producto" className="PreVBuscarProducto mr-2" value={this.state.buscar}
                                                onChange={this.handleChange} autoFocus/>
                                            {/* <button 
                                                onClick={this.handleOpenModal}
                                                type="button"
                                                className="btn btn-outline-info btn-sm"
                                                title="Seleccionar Almacén"
                                            >
                                                <i className="fa fa-warehouse" title="Seleccionar Almacén"></i>
                                            </button> */}
                                    </div>
                                    <div className="row form-group encabezadoPV">
                                        {/* PESTAÑAS LISTAS DE PRODUCTOS CON BOTONES*/}
                                        {/* **************************** */}
                                        <div>
                                            {/* { this.BotonTipoLista(1,"General") } */}
                                        </div>
                                        <div id="tableProdPreventa">
                                            <table className="table table-hover">
                                                <ListaProductos
                                                    listaProductos={filtrarProductos}
                                                    AddProductoInList={this.AddProductoInList}
                                                    StockDisponible={this.StockDisponible}
                                                />
                                            </table>
                                            {<ModalCliente  isOpen={this.state.modalClienteIsOpen} onClose={this.handleCloseModal}
                                                title="NUEVO CLIENTE" >
                                                <ClienteNuevo onClose={this.handleCloseModal} /*listaClientes={this.listaClientes}*//>
                                            </ModalCliente>}
                                        </div>   
                                    </div> 
                                  </div> 
                                </div>
                                </div>
                                <div className="totals__containerPreventa">
                        <div className="totals__containerPreventa--item">
                            <p value={this.state.Gravado}>
                            Gravado{" "}
                            <strong>
                                {this.state.Gravado.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                            <p value={this.state.Inafecto}>
                            Inafecto{" "}
                            <strong>
                                {this.state.Inafecto.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                            <p value={this.state.Exonerado}>
                            Exonerado{" "}
                            <strong>
                                {this.state.Exonerado.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                            <p>
                            Gratuitas:{" "}
                            <strong>
                                {this.state.Gratuitas.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                        </div>
                        <div className="totals__containerPreventa--item">
                            <p value={this.state.ICBPERPreventa}>
                            ICBPER{" "}
                            <strong>
                                {this.state.ICBPERPreventa.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                            <p value={this.state.IGVPreventa}>
                            IGV{" "}
                            <strong>
                                {this.state.IGVPreventa.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                            <p>
                            IVAP <strong>
                            {this.state.IVAP.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                            <p>
                            ISC:{" "}
                            <strong>
                                {this.state.ISC.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                                })}
                            </strong>
                            </p>
                        </div>
                        <div className="totals__containerPreventa--item-total">
                            <p>Total S./</p>
                            <input type="text" 
                                value={this.state.totalMonto.toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })} 
                                readOnly
                            >
                            </input>
                        </div>
                        <div className="totals__containerPreventa--item">
                            <button
                                className="generar__boton btn btn-primary"
                            onClick={()=>this.handleGenerarPreProcesarVales(this.state.newPreProcesarValeId)}
                            >
                            Procesar
                            </button>
                        </div>
                    </div> 
                                </div></div>
                                </div>

                                
        {/* <div>
            <input type="text" id="buscarEmpresa" placeholder="Producto" value={this.state.buscar} onChange={this.handleChange} autoFocus/>
        </div>
        <div id="tableProdPreventa">*/}
          
         {/*</div>  */}


        {/* <ProcesarValesUI
          {...this.state}
          activar = {this.activar}
          ceroSiNoHayNumeroPrecioUnidad = {this.ceroSiNoHayNumeroPrecioUnidad}
          ceroSiNoHayNumeroPorProcesar = {this.ceroSiNoHayNumeroPorProcesar}
          porProcesarChange = {this.porProcesarChange}
          precioUnidadChange = {this.precioUnidadChange}
          DocChange={this.DocChange}
          confirmarStock={this.confirmarStock}
          // InputCantidadPorProcesarChange = {this.InputCantidadPorProcesarChange}
          setActiveInputDoc={this.setActiveInputDoc}
          TraerClientePorDoc={this.TraerClientePorDoc}
          getProductosPorProcesar = {this.getProductosPorProcesar}
         // handleClickNuevo={this.handleClickNuevo}
          Alias={this.state.Alias}
          AliasChange={this.AliasChange}
          handleChange={this.handleChange}
          handleTipoPago={this.handleTipoPago}
          updateMontoPago={this.updateMontoPago}
          updateReferenciaPago={this.updateReferenciaPago}
          handleTipoComprobante={this.handleTipoComprobante}
          handleVuelto={this.handleVuelto}
          handleDescuento={this.handleDescuento}
          handlePagar={this.handlePagar}
          handleDescuentoOnKeyUp={this.handleDescuentoOnKeyUp}
          handleSavePDF={this.handleSavePDF}
          handleObservaciones={this.handleObservaciones}
          setRedirect={this.setRedirect}
          handlePrintTicket={this.handlePrintTicket}
          filtrarProductos={filtrarProductos}
        /> */}
      </div>
    );
  }
}

export default ProcesarVales;
