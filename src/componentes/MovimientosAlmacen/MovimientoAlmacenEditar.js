import React from "react";
import MovimientoAlmacenForm from "./MovimientoAlmacenForm"

class MovimientoAlmacenEditar extends React.Component{

    constructor(){
        super()
        this.state={
            loading: true,
            error:null,

            dataTipoMovimiento: [],
            dataTipoTransaccion: [],
            dataTipoDocumentoSunat: [],

            dataDetalleMovimientoAlmacen: [],

            form: {
                FechaActual: new Date(),
                FechaMovimiento: new Date(),
                IdTipoMovimientoAlmacen: null,
                IdTipoTransaccionAlmacen: null,
                IdTipoDocumentoSunat: null,
            }

        }

    }

    componentDidMount(){
        this.inicio()
    }

    inicio = async ()=>{
        await this.listaTipoMovimiento()
        await this.listaTipoDocumentosSunat()
        await this.listaDetalleMovimientoAlmacen(parseInt(this.props.itemmovimientoalmacen.idmovimientoalmacen))
    }

    listaTipoMovimiento= async ()=>{
        // debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch("/api/movimientosalmacen/tipomovimiento/list");
            const data = await response.json();
            if(data){
                this.setState({
                    loading: false,
                    dataTipoMovimiento: data[1],
                    form:{
                        ...this.state.form,
                        IdTipoMovimientoAlmacen: data[1][0].IdTipoMovimientoAlmacen,
                    }
                });
                await this.listaTipoTransaccion(data[1][0].IdTipoMovimientoAlmacen)
            }else{
                console.log("data vacia")
            }
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    listaTipoTransaccion= async (id)=>{
        // debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/movimientosalmacen/tipotransaccion/list/${id}`);
            const data = await response.json();
            if(data){
                this.setState({
                    loading: false,
                    dataTipoTransaccion: data[1],
                    form:{
                        ...this.state.form,
                        IdTipoTransaccionAlmacen: data[1][0].IdTipoTransaccionAlmacen,
                    }
                });
            }else{
                console.log("data vacia")
            }
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    listaTipoDocumentosSunat= async ()=>{
        // debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/movimientosalmacen/tipodocumentossunat/list`);
            const data = await response.json();
            if(data){
                this.setState({
                    loading: false,
                    dataTipoDocumentoSunat: data,
                    form:{
                        ...this.state.form,
                        IdTipoDocumentoSunat: data[0].IdTipoDocumentoSunat,
                    }
                });
            }else{
                console.log("data vacia")
            }
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    listaDetalleMovimientoAlmacen= async (idmov)=>{
        // debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/movimientosalmacen/detallemovimiento/list/${idmov}`);
            const data = await response.json();
            if(data){
                this.setState({
                    loading: false,
                    dataDetalleMovimientoAlmacen: data[1],
                });
            }else{
                console.log("data vacia")
            }
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    handleSubmit =  (e) => {
        // if(this.state.form.IdTipoMovimientoAlmacen && this.state.form.IdTipoMovimientoAlmacen !='0')
        // {
        //     if(this.props.accion=='Nuevo'){
        //         await this.crearOrdenCompra();
        //         await this.props.listaOrdenesCompraPorSucursal();
        //         debugger
        //     }else{
        //         await this.actualizarOrdenCompra();
        //     }
                

        // }else{
        //     // 3. alerta de información incompleta
        //     const r = this.props.accion =='Nuevo'?"Crear":"Actualizar";
        //     swal({
        //         title: 'Atención.!',
        //         text: `No se puede ${r} la Orden de Compra, información incompleta...`,
        //         icon:'error'
        //     })
        // }

    }

    handleChangeFechaMovimiento = (date) => {
        this.setState({
            form: {
                ... this.state.form,
                FechaMovimiento: date,

            },
        });
    }

    handleChangeTipoMovimiento = async (e) => {
        // debugger
        this.setState({
            form:{
                ...this.state.form,
                IdTipoMovimientoAlmacen: parseInt(e.target.value),
            }        
        });
        await this.listaTipoTransaccion(parseInt(e.target.value))
    }

    handleChangeTipoTransaccion = async (e) => {
        // debugger
        this.setState({
            form:{
                ...this.state.form,
                IdTipoTransaccionAlmacen: parseInt(e.target.value),
            }        
        });
        // await this.listaTipoTransaccion(e.target.value)
    }

    handleChangeTipoDocumentoSunat = async (e) => {
        // debugger
        this.setState({
            form:{
                ...this.state.form,
                IdTipoDocumentoSunat: parseInt(e.target.value),
            }        
        });
    }

    render(){
        return(
            <div>
                <MovimientoAlmacenForm
                    dataTipoMovimiento={this.state.dataTipoMovimiento}
                    dataTipoTransaccion={this.state.dataTipoTransaccion}
                    dataTipoDocumentoSunat={this.state.dataTipoDocumentoSunat}
                    dataDetalleMovimientoAlmacen={this.state.dataDetalleMovimientoAlmacen}
                    form = {this.state.form}
                    
                    handleChangeFechaMovimiento={this.handleChangeFechaMovimiento}

                    handleChangeTipoMovimiento={this.handleChangeTipoMovimiento}
                    handleChangeTipoTransaccion={this.handleChangeTipoTransaccion}
                    handleChangeTipoDocumentoSunat={this.handleChangeTipoDocumentoSunat}

                />
            </div>
        )
    }
}

export default MovimientoAlmacenEditar