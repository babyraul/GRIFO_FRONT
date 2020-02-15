import React from 'react';
import SearchItem from './SearchItem'
import ListItems from './ListItems'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import NumericInput from 'react-numeric-input';
import swal from "sweetalert";
import ProveedorNuevo from "../Proveedores/ProveedorNuevo";
import ModalProveedor from "../clientes/ClienteModal";
import { 
        BotonEditar, 
        BotonDelete, 
        BotonAdd, 
        BotonLetras,
        BotonAddCliente, 
        BotonAddProveedor,
        BotonAddPequeño
    } from '../Plantillas/Botones';

class OrdenCompraNueva extends React.Component {
    constructor () {
        super();
        this.state={
            modalIsOpen:false,
            FechaActual: new Date(),
            loading: false,
            error: null,
            inactivo: false,
            data: [],
            id_SelectSearch: null,
            PrecioCosto: 0.00,
            Cantidad: 0.00,
            dataAlmacenes: [],
            dataMoneda: [],
            objProveedor: [],

            form: {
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
    }

    componentDidMount () {
        this.listaProductos();
        this.listaAlmacenes();
        this.listaMonedas();

        
        // debugger;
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
            id_SelectSearch: selectedOption.value,
            PrecioCosto: selectedOption.PrecioCosto,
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
            PrecioCosto: e
        });
    }
    handleChangeCantidad = (e) => {
        // debugger
        this.setState({
            Cantidad: e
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
        this.setState({modalIsOpen:false})
    }    
    
    handleClickNuevoProveedor = (e)=>{
        console.log('ingreso')
        this.setState({modalIsOpen:true})

    }
    
    AsignarValorDoc = (dataProveedor)=>{
        console.log(dataProveedor)
        debugger
        this.setState({
            form: {
                ... this.state.form,
                Ruc: dataProveedor.Ruc,
                NomProveedor: dataProveedor.RazonSocial,
                NomContacto: dataProveedor.Contacto,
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
    };

    render () {
        return(
            <div>
                <div className="form-row">
                    <div className="col-3">
                        <label> Nro OC</label>
                        <input type="text" name="NroOC" className="form-control" placeholder="# orden"  disabled/>
                    </div>
                    <div className="col-9">
                        <label> Proveedor</label>
                        <input type="text" name="NroOC" className="form-control" placeholder="# orden" value={this.state.form.Ruc + ' :: ' + this.state.form.NomProveedor} disabled/>
                    </div>
                </div>
                <hr width="900px"></hr>
                <div className="d-flex flex-column">
                    <div className="p-1">
                        <form onSubmit={this.handleSubmit} className="grid">
                            <ul className="nav nav-tabs" id="pills-tab" role="tablist">
                                <li className="nav-item">
                                    <a className="nav-link active" id="pills-proveedor-tab" data-toggle="pill" href="#pills-proveedor" role="tab" aria-controls="pills-proveedor" aria-selected="true">Datos Proveedor</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-oc-tab" data-toggle="pill" href="#pills-oc" role="tab" aria-controls="pills-oc" aria-selected="false">Datos Orden de Compra</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-items-tab" data-toggle="pill" href="#pills-items" role="tab" aria-controls="pills-items" aria-selected="false">Lista de Items</a>
                                </li>
                            </ul>

                            <div className="tab-content" id="pills-tabContent">    
                                {/* Datos Proveedor */}
                                <div className="tab-pane fade show active p-3" id="pills-proveedor" role="tabpanel" aria-labelledby="pills-proveedor-tab">
                                    <div className="form-group row">
                                        <div className="col-3">
                                            <label> Nro RUC</label>
                                            <div className="input-group">
                                                <input  name="Ruc" 
                                                        className="form-control" 
                                                        onChange={this.handleChangeForm} 
                                                        type="text" 
                                                        value= {this.state.form.Ruc}
                                                        disabled={this.state.inactivo}
                                                        maxlength="11"
                                                />
                                                <div className="form-group-append">
                                                    <button 
                                                        type="submit" 
                                                        className="btn btn-outline-secondary"
                                                        onClick={this.handleClickRuc}
                                                    >
                                                        RUC
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-3 mt-4">
                                                <BotonAddProveedor
                                                    name="BtnAddProveedor"
                                                    onClick={this.handleClickNuevoProveedor}
                                                    title="agregar proveedor"
                                                />
                                        </div>
                                    </div>
                                    <div className="form-group row">
                                        <div className="col-12">
                                            <label> Proveedor</label>
                                            <input  type="text"  
                                                    name="NomProveedor" 
                                                    className="form-control" 
                                                    placeholder="razon social" 
                                                    onChange={this.handleChangeForm}
                                                    value={this.state.form.NomProveedor}
                                                    disabled={true}
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group row">
                                        <div className="col-12">
                                            <label> Contacto</label>
                                            <input  type="text"  
                                                    name="NomContacto" 
                                                    className="form-control" 
                                                    placeholder="persona de contacto" 
                                                    onChange={this.handleChangeForm}
                                                    value={this.state.form.NomContacto}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Datos de Envío */}
                                <div className="tab-pane fade p-3" id="pills-oc" role="tabpanel" aria-labelledby="pills-oc-tab">
                                    <div className="form-group row">
                                        <div className="col-3">
                                            <label>Fecha de Emisión</label>
                                            <DatePicker
                                                    name="FechaEmision"
                                                    showPopperArrow={true}
                                                    selected={this.state.form.FechaEmision}
                                                    onChange={this.handleChangeFechaEmision}
                                                    dateFormat="dd-MM-yyyy"
                                                    disabled={true}
                                            />
                                        </div>
                                        <div className="col-3">
                                            <label>Fecha de Entrega</label>
                                            <DatePicker
                                                    name="FechaEntrega"
                                                    showPopperArrow={true}
                                                    selected={this.state.form.FechaEntrega}
                                                    onChange={this.handleChangeFechaEntrega}
                                                    dateFormat="dd-MM-yyyy"
                                                    minDate={this.state.form.FechaEmision}
                                            />
                                        </div>
                                        <div className="col-3">
                                            <div className="form-check m-3">
                                                <input  className="form-check-input" 
                                                        type="checkbox" 
                                                        name ="IncluyeIgv" 
                                                        checked={this.state.form.IncluyeIgv} 
                                                        id="IncluyeIgv"
                                                        onChange={this.handleChangeCheckBox}
                                                />
                                                <label className="form-check-label" htmlFor="IncluyeIgv">Incluye IGV</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group row">
                                        <div className="col-12">
                                            <label>Almacén</label>
                                            <select  
                                                    className="form-control" 
                                                    aria-haspopup="true" 
                                                    name="IdAlmacen" 
                                                    value={this.state.form.IdAlmacen} 
                                                    onChange={this.handleChangeForm}
                                                    >
                                                        <option key={0} value={0}>seleccionar</option>
                                                        {
                                                            this.state.dataAlmacenes.map((item) => {
                                                                return <option key={item.IdAlmacen} value={item.IdAlmacen}>{item.Nombre}</option> 
                                                            })
                                                        }
                                                        
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-group row ">
                                        <div className="col-3">
                                            <label>Tipo Moneda</label>
                                            <select 
                                                    className="form-control custom-select " 
                                                    name="IdMoneda" 
                                                    value={this.state.form.IdMoneda}
                                                    onChange={this.handleChangeForm}
                                                    >
                                                <option  key={0} value={0}>seleccionar</option>
                                                    {
                                                        this.state.dataMoneda.map((item)=>{
                                                        return <option key={item.IdMoneda} value={item.IdMoneda}> {item.Nombre} </option>
                                                        })
                                                    }
                                            </select>
                                        </div>
                                        <div className="col-3">
                                            <div className="form-check">
                                                <label> Tipo Cambio</label>
                                                <NumericInput 
                                                    className="form-control form-control-sm" 
                                                    name="TipoCambio" 
                                                    min={0} 
                                                    max={10000} 
                                                    step={0.1}
                                                    precision={4} 
                                                    onChange={this.handleChangeTipoCambio}
                                                    value={this.state.form.TipoCambio}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-3">
                                            <label>Forma de Pago</label>
                                            <select onChange={this.handleChangeForm} 
                                                    className="form-control custom-select" 
                                                    name="FormaPago" 
                                                    value={this.state.form.FormaPago}
                                            >
                                                <option value="Contado">Contado</option>
                                                <option value="Credito">Crédito</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
    
                                {/* Lista de Items */}
                                <div className="tab-pane fade p-3" id="pills-items" role="tabpanel" aria-labelledby="pills-items-tab">
                                    <div className="form-row mb-3">
                                        <div className="col-12">
                                            <label>Elejir Item</label>
                                            <SearchItem 
                                                data_SelectSearch={this.state.data} 
                                                onChange={this.handleChange_SelectSearch} 
                                                id_SelectSearch={this.state.id_SelectSearch} />
                                        </div>                        
                                    </div>
                                    <div className="form-group row">
                                        <div className="col-3">
                                            <label> Precio Compra</label>
                                            <NumericInput 
                                                className="form-control form-control-sm" 
                                                name="PrecioCosto" 
                                                min={0} 
                                                max={10000} 
                                                step={1}
                                                precision={5} 
                                                onChange={this.handleChangePrecioCosto}
                                                value={this.state.PrecioCosto}
                                            />
                                        </div>
                                        <div className="col-3">
                                            <label> Cantidad</label>
                                            <NumericInput 
                                                className="form-control form-control-sm" 
                                                name="Cantidad" 
                                                min={0} 
                                                max={10000} 
                                                step={1}
                                                precision={5} 
                                                onChange={this.handleChangeCantidad}
                                                value={this.state.Cantidad}
                                            />
                                        </div>
                                        <div className="col-6 mt-4">
                                            <BotonAddPequeño title="agregar item"/>
                                        </div>                        
                                    </div>   
                                    <div className="form-row">
                                        <ListItems
                                            
                                        />
                                    </div>                             
                                </div>
    
                            </div>

                        </form>
                    </div>

                    {/* Totales */}
                    <div className="p-2">
                        <div className="card border-info mb-3">
                            <div className="card-header text-center">Totales</div>
                            <div className="card-body">
                                    
                            </div>
                        </div>
                    </div>
                </div>

                {/* Botones de Acción */}
                <div className="form-row justify-content-center" >
                    <button type="submit" className="btn btn-secondary mr-2">Cancelar</button>
                    <button type="submit" className="btn btn-info">Registrar OC</button>
                </div>
            
                {<ModalProveedor  isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal}
                                title="NUEVO PROVEEDOR" >
                                <ProveedorNuevo onClose={this.handleCloseModal} 
                                    NumeroDocumento={this.state.form.Ruc}
                                    AsignarValorDoc = {this.AsignarValorDoc}
                                />
                </ModalProveedor>}

            </div>



        )
    }
}

export default OrdenCompraNueva;