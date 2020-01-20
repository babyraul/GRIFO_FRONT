import React, { Component } from "react";
import swal from "sweetalert";
import {
  IGV,
  ICBPER,
  round,
  CONTADO,
  RUC,
  DNI,
  BOLETA,
  FACTURA,
  VALE
} from "../../Global";

import {notificationFacturaRUC,notificationClienteNoExiste, notificationStock0, notificationCantidadNegativa} from '../../componentes/Preventas/PreVentaNotify'

import jsPDF from "jspdf";
import { Redirect } from "react-router-dom";
import printTicket from "./Ticket";
import BuscarClientePorDoc from '../../componentes/Preventas/BuscarClientePorDoc'
import DetalleProductoCarrito from '../../componentes/Preventas/DetalleProductoCarrito'
import ModalCliente from '../../componentes/clientes/ClienteModal';
import ClienteNuevo from '../../componentes/clientes/ClientesNuevo';

import calcularVenta, { setPreciosYDescuento, setValorUnitario } from "../../helpers/calcularVenta.js";

//Header
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";


class PreProcesarValesEdit extends React.Component{

    constructor(){
        super();
        this.state = {
            buscar:"",
            Documento: "",
            dataCliente:[],
            IdCliente:"",
            IdEmpresa:"",
            Estado:"",
            IdPreProcesarVale:"",
            Total:1,
            dataProductos: {
                productos:[]
            },
            dataDetalle:{
                respuesta:[]
            },
            Estado:"",
            TasaIGV:"",
            TasaICBPER:"",
            Alias:"",
            RUSS:"",
            IdTipoDocumentoSunat:"",
        }

        this.getProductosPorProcesar = this.getProductosPorProcesar.bind(this);
        this.handleChange = this.handleChange.bind(this);
    }

    componentDidMount = async () => {
        const IdPreProcesarVale = this.props.match.params.IdPreProcesarVales;
        this.getRUSS();
        this.getPreProcesarValesById(IdPreProcesarVale)
        .then(()=>{
            this.TraerClientePorDoc(this.state.Documento)
        //     this.getAlmacenes()
            .then(()=>{
                this.getProductosPorProcesar()
                .then(()=>{
        //             this.getProductosPorCliente()
        //             this.getProductosMasVendidos()
                    this.getDetallePreProcesarVales(IdPreProcesarVale)
                })
            })
        })
    };

    getProductosPorProcesar = async() => {
        this.setState({ loading: true, error: null });
            try {
                const response = await fetch(`/api/vales/productosVale`);
                const data = await response.json();
                console.log(data)
                this.setState({
                    dataProductos: data
                });
                
                // this.AgregarCamposList(data.productosVale)
                await this.TributosInProductos(data.productosVale)
            } catch (error) {
                this.setState({ loading: false, error: error });
            }
      }

      async getDetallePreProcesarVales(IdPreProcesarVale) {

        try {
          const response = await fetch(`/api/gestionPreProcesarVales/detallepreProcesarVale/${IdPreProcesarVale}`);
          const data = await response.json();
          console.log(data)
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

    getRUSS = async () => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/empresas/getEmpresaByUser`);
            const data = await response.json();
            this.setState({RUSS:data[0].EsRuss})
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    async getPreProcesarValesById(IdPreProcesarVale){
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(
                `/api/gestionPreProcesarVales/preProcesarVales/${IdPreProcesarVale}`
              );
              
              const preProcesarVale = await response.json();
              console.log("preProcesarVale ", preProcesarVale)
              this.setState({
                IdPreProcesarVale: preProcesarVale.respuesta[0].IdPreProcesarVale,
                Total:preProcesarVale.respuesta[0].Total,
                IdCliente:preProcesarVale.respuesta[0].IdCliente,
                IdEmpresa:preProcesarVale.respuesta[0].IdEmpresa,
                Estado:preProcesarVale.respuesta[0].Estado,
                TasaICBPER:preProcesarVale.respuesta[0].TasaICBPER,
                TasaIGV:preProcesarVale.respuesta[0].TasaIGV,
                Alias:preProcesarVale.respuesta[0].Alias,
                Documento:preProcesarVale.respuesta[0].NroTipoDocumento,
                loading: false,                
                IdTipoDocumentoSunat: preProcesarVale.respuesta[0].IdTipoDocumentoSunat
            })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
        
    }

    handleChange = (e) => {
        this.setState({
            buscar: e.target.value
        });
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
                // StockPorCliente:[]
                });
                // this.getProductosPorCliente()
            });
            console.log(this.state.dataCliente)
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
              });
        }
    }

    render () {
        return (
            <React.Fragment>
                <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="PreProcesarVale"
                        child="Editar"
                    />
                    
              </React.Fragment>
        )
    }




}

export default PreProcesarValesEdit