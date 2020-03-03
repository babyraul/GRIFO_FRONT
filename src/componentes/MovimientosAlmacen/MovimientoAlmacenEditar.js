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
            dataListaProductos: [],

            dataDetalleMovimientoAlmacen: [],

            form: {
                IdMovimientoAlmacen: null,
                NroMA: '',
                FechaActual: new Date(),
                FechaMovimiento: new Date(),
                IdTipoMovimientoAlmacen: null,
                IdTipoTransaccionAlmacen: null,
                IdTipoDocumentoSunat: null,
                NroDocumentoSunat:'',
                IdOrdenCompra: null,
                NroOrdenCompra:'',
                Estado:'',

                //datos item seleccionado
                id_SelectSearch: null,
                PrecioCosto: 0.00,
                Cantidad: 0.00,
                IdUnidad: null,
                IdPresentacion: null,
            }

        }

    }

    componentDidMount(){
        this.inicio()
    }

    inicio =  async ()=>{
        if(this.props.accion=='Editar'){
             await this.traerMovimientoAlmacenPorId();
        }
        await this.listaTipoMovimiento()
        await this.listaTipoDocumentosSunat()
        await this.listaProductos()
        await this.listaDetalleMovimientoAlmacen()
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

    listaDetalleMovimientoAlmacen= async ()=>{
        // debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/movimientosalmacen/detallemovimiento/list/${this.state.form.IdMovimientoAlmacen}`);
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

    listaProductos = async () =>{
        this.setState({loading:true, error:null});
        try {
            // const response = await fetch(`/api/clientes/${this.state.buscar}`);
            // debugger;
            const response = await fetch(`/api/ordenescompra/listprod/382`,[]);
            const data = await response.json();
            //console.log(response.headers);
            this.setState({
                loading: false,
                dataListaProductos: data[0],
            });
        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    }
    traerMovimientoAlmacenPorId = async () => {
        debugger
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/movimientosalmacen/item/${this.props.itemmovimientoalmacen.idmovimientoalmacen}`);
            const obj = await response.json();
            console.log(obj);
            this.setState({
                loading: false,
                form:{
                    ... this.state.form,

                    IdMovimientoAlmacen: obj[1][0].IdMovimientoAlmacen,
                    NroMA: obj[1][0].Numero,
                    FechaMovimiento: new Date(obj[1][0].FechaMovimiento + "T00:00:00.000-05:00"),
                    Glosa: obj[1][0].Glosa,
                    IdTipoTransaccionAlmacen: obj[1][0].IdTipoTransaccionAlmacen,
                    IdAlmacen: obj[1][0].IdAlmacen,
                    IdTipoDocumentoSunat: obj[1][0].IdTipoDocumentoSunat,
                    NroDocumentoSunat: obj[1][0].NroDocumentoSunat,
                    IdOrdenCompra: obj[1][0].IdOrdenCompra,
                    NroOrdenCompra: obj[1][0].NroOrdenCompra,
                    Estado:obj[1][0].Estado,

                    Glosa: obj[1][0].Glosa,
                    SubTotal: obj[1][0].SubTotal,
                    IGV: obj[1][0].IGV,
                    Total: obj[1][0].Total,
                }
            });
            

        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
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

    handleChange_SelectSearch = (selectedOption ) => {
        this.setState({
            form: {
                ... this.state.form,
                id_SelectSearch: selectedOption.value,
                PrecioCosto: selectedOption.PrecioCosto,
                IdUnidad: selectedOption.IdUnidad,
                IdPresentacion: selectedOption.IdPresentacion
            }
        });
    }

    handleChangePrecioCosto = (e) => {
        // debugger
        this.setState({
            form: {
                ... this.state.form,
                PrecioCosto: e
            }
        });
    }

    handleChangeCantidad = (e) => {
        // debugger
        this.setState({
            form: {
                ... this.state.form,
                Cantidad: e
            }
        });
    }

    handleAgregarItem = async (e) => {
        e.preventDefault();
        try {
            // const config = {
            //     method: 'POST',
            //     headers: {
            //         'Accept': 'application/json',
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({
            //         IdDetalleOC: "1",
            //         IdOrdenCompra: this.state.form.IdOrdenCompra,
            //         IdProducto: this.state.form.id_SelectSearch,
            //         PrecioReferencial: this.state.form.PrecioCosto ,
            //         Cantidad: this.state.form.Cantidad,
            //         IdPresentacion: this.state.form.IdPresentacion,
            //         Total: parseFloat(this.state.form.PrecioCosto) * parseFloat(this.state.form.Cantidad),
            //         IdUnidad: this.state.form.IdUnidad
            //     })
            // };
            // debugger
            // const response = await fetch(`/api/ordenescompra/detalleoc/add/`, config);
            // const rpta = await response.json();
            // if(rpta[0][0][0].estado == 'Insertado'){
            //     this.listaDetalleOC();
            //     swal({
            //         title: 'Atención...! ',
            //         text: `Item agregado con éxito...`,
            //         icon:'success'
            //     })
            // }else if(rpta[0][0][0].estado == 'Duplicado') {
            //     swal({
            //         title: 'Atención...! ',
            //         text: `El item elegido ya está en lista...`,
            //         icon:'error'
            //     })
            // }

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };
    render(){
        return(
            <div>
                <MovimientoAlmacenForm
                    accion={this.props.accion}

                    handleCloseModalMA = {this.props.onClose}

                    dataTipoMovimiento={this.state.dataTipoMovimiento}
                    dataTipoTransaccion={this.state.dataTipoTransaccion}
                    dataTipoDocumentoSunat={this.state.dataTipoDocumentoSunat}
                    dataDetalleMovimientoAlmacen={this.state.dataDetalleMovimientoAlmacen}
                    dataListaProductos= {this.state.dataListaProductos}

                    form = {this.state.form}
                    
                    handleChangeFechaMovimiento={this.handleChangeFechaMovimiento}

                    handleChangeTipoMovimiento={this.handleChangeTipoMovimiento}
                    handleChangeTipoTransaccion={this.handleChangeTipoTransaccion}
                    handleChangeTipoDocumentoSunat={this.handleChangeTipoDocumentoSunat}
                    handleChangePrecioCosto = {this.handleChangePrecioCosto}
                    handleChangeCantidad = {this.handleChangeCantidad}
                    handleAgregarItem = {this.handleAgregarItem}

                />
            </div>
        )
    }
}

export default MovimientoAlmacenEditar