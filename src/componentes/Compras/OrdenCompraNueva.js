import React from 'react';
import "react-datepicker/dist/react-datepicker.css";
import swal from "sweetalert";


import OrdenCompraForm from "./OrdenCompraForm";

class OrdenCompraNueva extends React.Component {
    constructor () {
        super();
        this.state={
            loading: false,
            error: null,
            
            data: [],
            dataAlmacenes: [],
            dataMoneda: [],
            objProveedor: [],
            dataDetalleOC: [],
            
            form: {
                modalIsOpen:false,
                FechaActual: new Date(),
                //datos item seleccionado
                id_SelectSearch: null,
                PrecioCosto: 0.00,
                Cantidad: 0.00,
                IdUnidad: null,
                IdPresentacion: null,
                respuestaInsert: null,
    
                inactivo: false,

                IdOrdenCompra:1,
                NroOC: '',
                Ruc: '',
                NomProveedor: '',
                NomContacto: '',
                FechaEmision: new Date(),
                FechaEntrega: new Date(),
                IdAlmacen: '0',
                IdMoneda: '1',
                IncluyeIgv: true,
                TipoCambio: 1.0000,
                FormaPago:'Contado'
            }
        }
        this.handleEliminarItem = this.handleEliminarItem.bind(this);
    }

    componentDidMount () {
        this.listaProductos();
        this.listaAlmacenes();
        this.listaMonedas();
        this.listaDetalleOC();

        //si es nuevo
        if(this.props.accion =='Nuevo'){
            this.crearOrdenCompra()
        }
        
        // debugger;
    }
    
    crearOrdenCompra = async () => {
        try {
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdOrdenCompra: '1',
                    FechaRegistro: null,
                    FechaEmision:null,
                    FechaEntrega: null,
                    Serie: null,
                    Numero: null,
                    IdMoneda: null,
                    TipoCambio: null,
                    IdUsuario: null,
                    IdSucursal: '1',
                    Estado: 'Por Procesar',
                    IdAlmacen: null,
                    Glosa: null,
                    IdProveedor : null,             
                })
            };
            debugger
            const response = await fetch(`/api/ordenescompra/add/`, config);
            const rpta = await response.json();
            this.setState({
                form: {
                    ... this.state.form,
                    IdOrdenCompra: rpta[0][0][0].estado
                }
            })


        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };


    eliminarOrdenCompra = async (id) => {
        try {
            if(id){
                const response= await fetch(`/api/ordenescompra/delete/${id}`,{
                    method:"DELETE",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    }
                });
                const rpta = await response.json();

                if(rpta){
                    swal({
                        title: 'Atención...! ',
                        text: `Item eliminado correctamente...`,
                        icon:'success'
                    })
                    this.listaDetalleOC();
                }
                debugger
                console.log(rpta);
            }
        } catch (error) {
            this.setState({
                loading: false,
                error: error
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

    handleChangeFechaEmision = (date) => {
        this.setState({
            form: {
                ... this.state.form,
                FechaEmision: date,

            },
        });
    }

    handleChangeFechaEntrega = (date) => {
        this.setState({
            form: {
                ... this.state.form,
                FechaEntrega: date,
            },
        });
    }

    formatDate = (date,formatstring) => {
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
    
    handleChangeAlmacenes = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
        // console.log(e.target.name, e.target.value)
    };
    
    handleChangeCheckBox = (e) => {
        this.setState({
            form: {
                ... this.state.form,
                [e.target.name]: e.target.checked

            },
        });
    }
    
    handleChangeTipoCambio = (e) => {
        // debugger
        this.setState({
            form: {
                ... this.state.form,
                TipoCambio: e

            },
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

    handleSubmit = async (e) => {
        e.preventDefault();
    }

    handleClickRuc= async (e)=>{
        if(this.state.form.Ruc.toString().length != 11){
            swal({
                title: 'Atención...! ',
                text: `Ingrese un nro de RUC válido de 11 dígitos a buscar...`,
                icon:'error'
            })
        } else {
            debugger
            await this.traerProveedor(this.state.form.Ruc)
            if( this.state.objProveedor.length===0){
                swal({
                    title: 'Atención...! ',
                    text: `El proveedor no existe desea crear uno nuevo?`,
                    icon:'error',
                    buttons: [
                        'No',
                        'Si'
                      ],
                }).then((isConfirm)=>{
                    if(isConfirm){
                        this.handleClickNuevoProveedor()
                        // swal({
                        //     title:'Llamar nuevo proveedor'
                        // })
                    }else{
                        swal({
                            title:'No hacer nada'
                        })
                    }
                })
            }
        }
    }
    
    handleCloseModal = (e) => {
        debugger
        if(this.props.accion=='Nuevo'){
            this.eliminarOrdenCompra(this.state.form.IdOrdenCompra);
        }
        this.setState({
            form: {
                ... this.state.form,
                modalIsOpen:false
            }
        })
    }    
    
    handleClickNuevoProveedor = (e)=>{
        console.log('ingreso')
        this.setState({
            form: {
                ... this.state.form,
                modalIsOpen:true
            }
        })

    }
    
    AsignarValorDoc = (dataProveedor)=>{
        console.log(dataProveedor)
        debugger
        this.setState({
            form: {
                ... this.state.form,
                Ruc: dataProveedor.Ruc,
                NomProveedor: dataProveedor.RazonSocial,
                NomContacto: dataProveedor.Contacto.toString().toUpperCase(),
            },
        });
        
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
                data: data[0],
            });
        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    listaAlmacenes = async () =>{
        this.setState({loading:true, error:null});
        try {
            // const response = await fetch(`/api/clientes/${this.state.buscar}`);
            // debugger;
            const response = await fetch(`/api/almacenes/AlmacenBySucursal`,[]);
            const data = await response.json();
            // console.log(data);
            this.setState({
                loading: false,
                dataAlmacenes: data.results,
            });
            // console.log(this.state.dataAlmacenes);
        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    listaDetalleOC = async () =>{
        this.setState({loading:true, error:null});
        try {
            // const response = await fetch(`/api/clientes/${this.state.buscar}`);
            // debugger;
            const response = await fetch(`/api/ordenescompra/detalleoc/${this.state.form.IdOrdenCompra}`,[]);
            const data = await response.json();
            // console.log(data[1]);
            this.setState({
                loading: false,
                dataDetalleOC: data[1],
            });
            // console.log(this.state.dataAlmacenes);
        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    listaMonedas = async () => {
        this.setState({ loading: true, error: null });
        try {
            // debugger
            const response = await fetch(`/api/clientes/monedas/`);
            const data = await response.json();
            // console.log(data)
            this.setState({
                loading: false,
                dataMoneda: data.results,

            });
            // console.log(this.state.dataMoneda)
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

    traerProveedor = async (Ruc) => {
        this.setState({ loading: true, error: null });
        try {
            // debugger
            const response = await fetch(`/api/proveedores/ruc/${Ruc}`);
            const data = await response.json();
            console.log(data[1][0])
            this.setState({
                loading: false,
                objProveedor: data[1],
                form: {
                    ... this.state.form,
                    NomProveedor: data[1][0].RazonSocial,
                    NomContacto: data[1][0].Contacto
                },

            });
            // console.log(this.state.dataMoneda)
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }
    
    handleEliminarItem (reg) {
        swal({
            title: 'Atención...! ',
            text: `Desea Eliminar el item ${reg.NomProducto}?`,
            icon:'error',
            buttons: [
                'No',
                'Si'
              ],
        }).then((isConfirm)=>{
            if(isConfirm){
                this.eliminarItem(reg);
            }
        })

    }

    async eliminarItem(reg){
        var id = reg.IdDetalleOC
        console.log(reg);
        try {
            if(id){
                const response= await fetch(`/api/ordenescompra/detalleoc/delete/${id}`,{
                    method:"DELETE",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    }
                });
                const rpta = await response.json();

                if(rpta){
                    swal({
                        title: 'Atención...! ',
                        text: `Item eliminado correctamente...`,
                        icon:'success'
                    })
                    this.listaDetalleOC();
                }
                debugger
                console.log(rpta);
            }
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }

    }

    handleAgregarItem = async () => {
        try {
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdDetalleOC: "1",
                    IdOrdenCompra: this.state.form.IdOrdenCompra,
                    IdProducto: this.state.form.id_SelectSearch,
                    PrecioReferencial: this.state.form.PrecioCosto ,
                    Cantidad: this.state.form.Cantidad,
                    IdPresentacion: this.state.form.IdPresentacion,
                    Total: parseFloat(this.state.form.PrecioCosto) * parseFloat(this.state.form.Cantidad),
                    IdUnidad: this.state.form.IdUnidad
                })
            };
            debugger
            const response = await fetch(`/api/ordenescompra/detalleoc/add/`, config);
            const rpta = await response.json();
            if(rpta[0][0][0].estado == 'Insertado'){
                swal({
                    title: 'Atención...! ',
                    text: `Item agregado con éxito...`,
                    icon:'success'
                })
                this.listaDetalleOC();
            }else if(rpta[0][0][0].estado == 'Duplicado') {
                swal({
                    title: 'Atención...! ',
                    text: `El item elegido ya está en lista...`,
                    icon:'error'
                })
            }

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };


    render () {
        return(
           <OrdenCompraForm
                onClose={this.props.onClose}
                form={this.state.form}
                data={this.state.data}
                dataAlmacenes = {this.state.dataAlmacenes}
                dataMoneda = {this.state.dataMoneda}
                objProveedor = {this.state.objProveedor}
                dataDetalleOC = {this.state.dataDetalleOC}

                handleChangeForm = {this.handleChangeForm}
                handleChangeFechaEmision = {this.handleChangeFechaEmision}
                handleChangeFechaEntrega = {this.handleChangeFechaEntrega}
                handleChange_SelectSearch = {this.handleChange_SelectSearch}
                handleChangeAlmacenes = {this.handleChangeAlmacenes}
                handleChangeCheckBox = {this.handleChangeCheckBox}
                handleChangeTipoCambio = {this.handleChangeTipoCambio}
                handleChangePrecioCosto = {this.handleChangePrecioCosto}
                handleChangeCantidad = {this.handleChangeCantidad}
                handleSubmit = {this.handleSubmit}
                handleClickRuc = {this.handleClickRuc}
                handleCloseModal = {this.handleCloseModal}
                handleClickNuevoProveedor = {this.handleClickNuevoProveedor}
                AsignarValorDoc = {this.AsignarValorDoc}
                listaProductos = {this.listaProductos}
                listaAlmacenes = {this.listaAlmacenes}
                listaDetalleOC = {this.listaDetalleOC}
                listaMonedas = {this.listaMonedas}
                traerProveedor = {this.traerProveedor}
                handleEliminarItem = {this.handleEliminarItem}
                handleAgregarItem = {this.handleAgregarItem}

           />
        )
    }
}

export default OrdenCompraNueva;