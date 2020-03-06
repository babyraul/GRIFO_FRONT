import React from "react";
import MovimientoAlmacenForm from "./MovimientoAlmacenForm"
import swal from "sweetalert";
import PageLoading from '../PageLoading';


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
                EsCompraLocal: true,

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
                Estado:'Sin Generar',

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
        debugger
        this.inicio()
    }

    inicio =  async ()=>{
        await this.listaTipoMovimiento()
        await this.listaTipoDocumentosSunat()
        await this.listaProductos()
        if(this.props.accion=='Editar'){
            await this.traerMovimientoAlmacenPorId();
            await this.listaDetalleMovimientoAlmacen()
        }
   }

    listaTipoMovimiento= async ()=>{
        debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch("/api/movimientosalmacen/tipomovimiento/list");
            const data = await response.json();
            if(data){
                this.setState({
                    // loading: false,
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
        debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/movimientosalmacen/tipotransaccion/list/${id}`);
            const data = await response.json();
            if(data){
                this.setState({
                    // loading: false,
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
        debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/movimientosalmacen/tipodocumentossunat/list`);
            const data = await response.json();
            if(data){
                this.setState({
                    // loading: false,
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
        debugger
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
        debugger
        this.setState({loading: true, error: null});
        try {
            // const response = await fetch(`/api/clientes/${this.state.buscar}`);
            // debugger;
            const response = await fetch(`/api/ordenescompra/listprod/382`,[]);
            const data = await response.json();
            //console.log(response.headers);
            this.setState({
                loading: this.props.accion==='Editar' ? true : false,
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
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/movimientosalmacen/item/${this.props.itemmovimientoalmacen.idmovimientoalmacen}`);
            const obj = await response.json();
            console.log(obj);
            this.setState({
                // loading: false,
                form:{
                    ... this.state.form,

                    IdMovimientoAlmacen: obj[1][0].IdMovimientoAlmacen,
                    NroMA: obj[1][0].Numero,
                    FechaMovimiento: new Date(obj[1][0].FechaMovimiento + "T00:00:00.000-05:00"),
                    Glosa: obj[1][0].Glosa,
                    IdTipoMovimientoAlmacen: obj[1][0].IdTipoMovimientoAlmacen,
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

    handleSubmit =  async (e) => {
        debugger
        if( this.state.form.IdTipoMovimientoAlmacen && 
            this.state.form.IdTipoMovimientoAlmacen &&
            this.state.form.NroDocumentoSunat != ''
          )
        {
            if(this.props.accion=='Nuevo'){

                await this.crearMovimientoAlmacen();
                // await this.props.listaOrdenesCompraPorSucursal();
                debugger
            }else{
                await this.actualizarMovimientoAlmacen();
            }
                

        }else{
            // 3. alerta de información incompleta
            const r = this.props.accion =='Nuevo'?"Crear":"Actualizar";
            swal({
                title: 'Atención.!',
                text: `No se puede ${r} el registro de Movimiento de Almacén, información incompleta...`,
                icon:'error'
            })
        }

    }

    formatDate = (date,formatstring) => {
        debugger
        switch(formatstring) {
            case 'dd-mm-yyyy':
                return `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
                break;
            case 'yyyy-mm-dd':
                return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
                break;
            default:
                return `${date.getMonth() + 1}-${date.getDate()}-${date.getFullYear()}`
              // code block
        }
    }
    crearMovimientoAlmacen = async () => {
        try {
            debugger
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdMovimientoAlmacen: 1,
                    Numero: '',
                    FechaRegistro: this.formatDate(this.state.form.FechaActual,'yyyy-mm-dd'),
                    FechaMovimiento: this.formatDate(this.state.form.FechaMovimiento,'yyyy-mm-dd'),
                    Glosa: this.state.form.Glosa,
                    IdTipoTransaccionAlmacen: this.state.form.IdTipoTransaccionAlmacen,
                    IdAlmacen: this.props.IdAlmacen,
                    IdTipoDocumentoSunat: this.state.form.IdTipoDocumentoSunat,
                    NroDocumentoSunat: this.state.form.NroDocumentoSunat,
                    IdOrdenCompra: this.state.form.IdOrdenCompra,
                    NroOrdenCompra: this.state.form.NroOrdenCompra,
                    Estado: this.state.form.Estado
                })
            };
            debugger
            const response = await fetch(`/api/movimientosalmacen/add/`, config);
            const rpta = await response.json();
            if(parseInt(rpta[0][0][0].estado) != -1) // creó correctamente
            {
                this.setState({
                    form: {
                        ... this.state.form,
                        IdMovimientoAlmacen: rpta[0][0][0].estado,
                        // accion: 'Editar'
                    }
                })
                await this.props.cambiarAccion('Editar');
                debugger
                swal({
                    title: 'Atención..!',
                    text: `Movimiento de Almacen creado, registre su detalle...`,
                    icon:'success'
                })
                
                await this.props.listaMovimientosAlmacenPorAlmacen(this.props.IdAlmacen);

            }else{
                swal({
                    title: 'Atención..!',
                    text: `Error al Crear registro Movimiento Almacén...`,
                    icon:'error'
                })
            }
            

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }

    }

    actualizarMovimientoAlmacen = async () => {
        try {
            debugger
            const config = {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdMovimientoAlmacen: this.state.form.IdMovimientoAlmacen,
                    FechaMovimiento: this.formatDate(this.state.form.FechaMovimiento,'yyyy-mm-dd'),
                    Glosa: this.state.form.Glosa,
                    IdTipoTransaccionAlmacen: this.state.form.IdTipoTransaccionAlmacen,
                    IdAlmacen: this.props.IdAlmacen,
                    IdTipoDocumentoSunat: this.state.form.IdTipoDocumentoSunat,
                    NroDocumentoSunat: this.state.form.NroDocumentoSunat,
                    IdOrdenCompra: this.state.form.IdOrdenCompra,
                    NroOrdenCompra: this.state.form.NroOrdenCompra,
                })
            };
            debugger
            const res = await fetch(`/api/movimientosalmacen/update/${this.state.form.IdMovimientoAlmacen}`, config);
            const rpta = await res.json();

            if(rpta.respuesta) // actualizó correctamente
            {
                swal({
                    title: 'Atención..!',
                    text: `Se Actualizó correctamente el Movimiento de Almacèn...`,
                    icon:'success'
                })
                await this.props.listaMovimientosAlmacenPorAlmacen(this.props.IdAlmacen);
            }else{
                swal({
                    title: 'Atención..!',
                    text: `Error al Actualizar el Movimiento de Almacèn...`,
                    icon:'error'
                })
            }
            this.props.onClose();

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }

    }

    handleChangeForm = (e) => {
        // debugger
        this.setState({
            form: {
                ... this.state.form,
                [e.target.name]: e.target.value,

            },
        });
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
        // this.setState({loading: true, error: null});
        this.setState({
            form:{
                ...this.state.form,
                IdTipoMovimientoAlmacen: parseInt(e.target.value),
            }        
        });
        await this.listaTipoTransaccion(parseInt(e.target.value))
        this.setState({loading: false, error: null});
    }

    handleChangeTipoTransaccion = async (e) => {
        // Si es Compra Local, IdTipoTransaccionAlmacen = 1   
        this.setState({
            form:{
                ...this.state.form,
                IdTipoTransaccionAlmacen: parseInt(e.target.value),
                EsCompraLocal: parseInt(e.target.value) === 1 ? true : false ,
            }        
        });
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
            // this.setState({
            //     loading: false,
            //     error: error,
            // });
        }
    };
    render(){
        debugger
        if(this.state.error){
            return `Error: ${this.state.error.message}`;
        }

        if  (
                ( this.state.loading === true && this.state.dataTipoMovimiento.length === 0 ) || 
                ( this.state.loading === true && this.state.dataListaProductos.length === 0 ) ||
                ( this.state.loading === true && this.state.dataTipoDocumentoSunat.length === 0) ||
                ( this.state.loading === true && this.state.dataTipoTransaccion.length === 0) ||
                ( this.state.loading === true && this.state.dataDetalleMovimientoAlmacen.length === 0)
            )
        {
            return  <div >
                        <hr width="1024px"></hr>
                        {/* <p>cargando...</p> */}
                        <PageLoading/>
                    </div>
        }
        // if(this.state.dataDetalleMovimientoAlmacen.length === 0 || this.state.dataDetalleMovimientoAlmacen=== undefined){
        //         return (
        //                 <div >
        //                     <hr width="1024px"></hr>
        //                     <p>cargando...</p>
        //                 </div>
        //         );
        // } else {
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
                        handleSubmit = {this.handleSubmit}
                        handleChangeForm = {this.handleChangeForm}
    
                    />
                </div>
            )
        
    }
}

export default MovimientoAlmacenEditar