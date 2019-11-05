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
import {notificationPrecioCosto, notificationStock0} from './PreVentaNotify'
import {FindPrecioMenor,FindPrecioEspecial,
        FindPrecioFamiliar,GetPrecioCosto,
        FindPrecioPorMayor} from './PreciosPreventa'
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";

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
        // this.getProductos = this.getProductos.bind(this);
        // this.handleChange = this.handleChange.bind(this);
        // this.DocChange = this.DocChange.bind(this)
        // this.NewPreVenta = this.NewPreVenta.bind(this)
        // this.TipoStockChange = this.TipoStockChange.bind(this)
        // this.handleTipoComprobante = this.handleTipoComprobante.bind(this)
        // /**FUNCION DE LOS 3 BOTONES DEL DETALLE, TIENEN QUE ESTAR PARA Q FUNCIONE
        //  ************* PORQUE ESTA EN OTRO COMPONENTE****************************
        //  ************************************************************************/
        // this.AddProductoInList = this.AddProductoInList.bind(this)
        // this.AgregarCantidadDet = this.AgregarCantidadDet.bind(this)
        // this.RestarCantidadDet = this.RestarCantidadDet.bind(this)
        // this.RemoveProductoInList = this.RemoveProductoInList.bind(this)
        // this.PrecioChange = this.PrecioChange.bind(this)
    }

    componentDidMount = async () => {
        const IdPreventa = this.props.match.params.IdPreventa;
        await this.getPreventaById(IdPreventa);
        await this.getDetallePreventa(IdPreventa);
        // this.getProductos();
        // this.getConfigVendeConStock();
        // /**PRIMERO SE EJECUTAN LAS FUNCIONES DEL PROMISE**
        //  * ***********Y LUEGO CONTINUA*********** */
        // await Promise.all([
        //     await this.TraerClientePorDoc("99999999"),
        //     this.getTiposDocumentoSunat()
        // ])
        // this.intervalo=setInterval(this.getProductos,1000)
    };

    async getPreventaById(IdPreventa){
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(
                `/api/gestionPreventas/preventa/${IdPreventa}`
              );
              const preventa = await response.json();
              //console.log(preventa)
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
          } catch (error) {
            this.setState({ loading: false, error: error });
          }
          //console.log(this.state.dataDetalle.respuesta)
    }

    render(){
        return(
            <React.Fragment>
                <p>asdasd</p>
            </React.Fragment>
        )
    }
}

export default PreVentaEdit