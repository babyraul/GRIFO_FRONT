import React from "react"
import NotasCDList from './NotasCDList'
import PageLoading from '../PageLoading'
import swal from "sweetalert"
import { pdf, PDFDownloadLink, Document, Page, BlobProvider } from '@react-pdf/renderer'
import FileSaver from "file-saver"

class NotasCDListController extends React.Component {

    constructor() {
        super()
        this.state={
            loading: true,
            error:null,

            IdTipoNCD: "1",
            dataTipoNCD: [],
            IdEmpresa: 1,
            dataNotasCD: [],

            Venta: [],
            DetallesVenta: [],

        }
    }

    async componentDidMount(){
        // debugger
        await this.getTipos(1)
        await this.getListaNotasCD(1)
    }

    

    getTipos= async (tipo)=>{
        // debugger
        tipo = -1 // todos
        this.setState({ loading: true, error: null });
        try {
            // debugger
            const response = await fetch(`/api/notascd/listtipo/${tipo}`);
            const data = await response.json();
            this.setState({
                // loading: false,
                dataTipoNCD: data
            });
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    getListaNotasCD= async (idemp)=>{
        debugger
        this.setState({ loading: true, error: null });
        try {
            debugger
            const response = await fetch(`/api/notascd/list/${idemp}`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataNotasCD: data
            });
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    async sendxml(IdRegistroVentas) {
        debugger
        try {
          // console.log("Before1");
    
          const response = await fetch(`/api/configFactElectronica/ce/enviarnc/${IdRegistroVentas}`);
          const rpta = await response.json();
          debugger
          if(rpta.success){
            await this.getListaNotasCD(IdRegistroVentas)
            if(rpta.message.envioOPER.message.codigo === '0'){
                swal({
                    title: 'Envío Correcto',
                    text: 'La Nota de Crédito fué enviado al Operador, verifique el Código de Respuesta',
                    icon: 'success'
                  })
            }else{
                swal({
                  title: 'Se envió con errores',
                  text: `El Operador indica Nota de Crédito con errores, verifique el código`,
                  icon:'warning'
                })
            }
          }else{
            swal({
              title: 'Error de Envío',
              text: `La Nota de Crédito no fué enviada al Operador`,
              icon:'warning'
            })
          }
    
        } catch (error) {
          this.setState({ error, isLoading: false });
        }
    }
    async getVenta(IdRegistroVenta) {
        // var IdRegistroVenta = this.props.match.params.IdRegistroVenta;
    
        await fetch(`/api/ventas/get/${IdRegistroVenta}`)
          .then(response => response.json())
          .then(Venta => {
              // console.log("Aqui debe legar los telefonos", Venta)
              this.setState({
                Venta: Venta.respuesta[0],
                isLoading: false
              })
            }
          )
          .catch(error => this.setState({ error, isLoading: false }));
    }
    
    async getDetalleVenta(IdRegistroVenta) {
    // var IdRegistroVenta = this.props.match.params.IdRegistroVenta;
        await fetch(`/api/ventas/detalles/${IdRegistroVenta}`)
            .then(response => response.json())
            .then(DetallesVenta =>
            this.setState({
                DetallesVenta: DetallesVenta.respuesta,
                isLoading: false
            })
            )
            .catch(error => this.setState({ error, isLoading: false }));
    }

    async crearPD(IdRegistroVenta) {
        await this.getVenta(IdRegistroVenta)
        await this.getDetalleVenta(IdRegistroVenta)
        // const blobReport

    }
    
    

    render() {
        // if (this.state.dataTipoNCD.length <= 0 || this.state.dataNotasCD.length <= 0){
        //     return <PageLoading/>
        // } else {
            return (
                <div className="container mt-3 w-80"> 
                    <NotasCDList
                        IdTipoNCD = {this.state.IdTipoNCD}
                        dataTipoNCD = {this.state.dataTipoNCD}
                        dataNotasCD = {this.state.dataNotasCD}
                        getListaNotasCD = {this.getListaNotasCD}
                        sendxml = {this.sendxml}
                        loading = {this.state.loading}
                        error = {this.state.error}
                    />
                </div>
            )                        
        // }
    }
}

export default NotasCDListController