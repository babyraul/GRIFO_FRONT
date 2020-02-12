import React from 'react';
import SearchItem from './SearchItem'
import ListItems from './ListItems'
import { BotonAdd } from '../Plantillas/Botones';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


class OrdenCompraNueva extends React.Component {
    constructor () {
        super();
        this.state={
            FechaActual: new Date(),
            loading: false,
            error: null,
            data: [],
            id_SelectSearch:'',
            dataAlmacenes: [],
            dataMoneda: [],
            form: {
                NroOC: '',
                Ruc: '',
                NomProveedor: '',
                FechaEmision: '',
                FechaEntrega: '',
                IdAlmacen: '0',
                IdMoneda: '1',
                IncluyeIgv: false,
                TipoCambio: 1,
                Precio: 0.00,
                Cantidad: 0.00,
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

    handleChange = (e) => {
        debugger
        this.setState({
            form: {
                ... this.state.form,
                [e.target.name]: e.target.value,

            },
        });
    }

    handleChange_SelectSearch () {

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
    
    handleSubmit = async (e) => {
        e.preventDefault();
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


    render () {
        return(
            <div>
                <div className="form-row">
                    <div className="col-3">
                        <label> Nro OC</label>
                        <input type="text" name="NroOC" className="form-control" placeholder="# orden" onChange={this.handleChange}/>
                    </div>
                </div>
                <hr width="900px"></hr>
                <div className="d-flex flex-column">
                    <div className="p-1">
                        <form onSubmit={this.handleSubmit} className="grid">
                            <ul className="nav nav-tabs" id="pills-tab" role="tablist">
                                <li className="nav-item">
                                    <a className="nav-link active" id="pills-home-tab" data-toggle="pill" href="#pills-home" role="tab" aria-controls="pills-home" aria-selected="true">Datos Proveedor</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-ubigeo-tab" data-toggle="pill" href="#pills-ubigeo" role="tab" aria-controls="pills-profile" aria-selected="false">Datos Orden de Compra</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-profile-tab" data-toggle="pill" href="#pills-profile" role="tab" aria-controls="pills-profile" aria-selected="false">Lista de Items</a>
                                </li>
                            </ul>

                            <div className="tab-content" id="pills-tabContent">    
                                {/* Datos Proveedor */}
                                <div className="tab-pane fade show active p-3" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                                    <div className="form-row">
                                        <div className="col-5">
                                            <label> Nro RUC</label>
                                            <div className="input-group mb-3">
                                                <input name="Ruc" className="form-control" onChange={this.handleChange} type="text" />
                                                <div className="input-group-append">
                                                    <button type="submit" className="btn btn-outline-secondary">
                                                        RUC
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="col-12">
                                            <label> Proveedor</label>
                                            <input type="text"  name="NomProveedor" className="form-control" placeholder="razon social" onChange={this.handleChange}/>
                                        </div>
                                    </div>
                                </div>
                                {/* Datos de Envío */}
                                <div className="tab-pane fade p-3" id="pills-ubigeo" role="tabpanel" aria-labelledby="pills-ubigeo-tab">
                                    <div className="form-row">
                                        <div className="col-4">
                                            <label>Fecha de Emisión</label>
                                            <DatePicker 
                                                name="FechaEmision" 
                                                selected={this.state.FechaActual} 
                                                onChange={this.handleChange}
                                                dateFormat="dd/MM/yyyy"
                                             />
                                        </div>
                                        <div className="col-4">
                                            <label>Fecha de Entrega</label>
                                            <input name="FechaEntrega"  className="form-control" type="date"  />
                                        </div>
                                        <div className="col-4">
                                            <label>Almacén</label>
                                            <select  
                                                    className="form-control" 
                                                    aria-haspopup="true" 
                                                    name="IdAlmacen" 
                                                    value={this.state.form.IdAlmacen} 
                                                    onChange={this.handleChange}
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
                                    <div className="form-row ">
                                        <div className="col-6">
                                            <label>Tipo Moneda</label>
                                            <select 
                                                    className="form-control custom-select " 
                                                    name="IdMoneda" 
                                                    value={this.state.form.IdMoneda}
                                                    onChange={this.handleChange}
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
                                                <input  type="number" 
                                                        min="0" 
                                                        max="1000" 
                                                        step="0.03" 
                                                        className="form-control" 
                                                        name="TipoCambio" 
                                                        value={this.state.form.TipoCambio}
                                                        onChange={this.state.form.onChange}
                                                value="0.00"/>
                                            </div>
                                        </div>
                                        <div className="col-3">
                                            <div className="form-check m-3">
                                                <input  className="form-check-input" type="checkbox" name ="IncluyeIgv" 
                                                checked={this.state.form.IncluyeIgv} id="IncluyeIgv"
                                                onChange={this.handleChangeCheckBox}
                                                />
                                                <label className="form-check-label" htmlFor="IncluyeIgv">Incluye IGV</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-row ">
                                        <div className="col-3">
                                            <label>Forma de Pago</label>
                                            <select onChange={this.handleChange} className="form-control custom-select" name="FormaPago" 
                                            value={this.state.form.FormaPago}>
                                                <option value="Contado">Contado</option>
                                                <option value="Credito">Crédito</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
    
                                {/* Lista de Items */}
                                <div className="tab-pane fade p-3" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">
                                    <div className="form-row">
                                        <div className="col-12">
                                            <SearchItem 
                                                data_SelectSearch={this.state.data} 
                                                handleChange_SelectSearch={this.handleChange_SelectSearch} 
                                                id_SelectSearch={this.state.id_SelectSearch} />
                                        </div>                        
                                    </div>
                                    <div className="form-row">
                                        <div className="col-3">
                                            <label> Precio</label>
                                            <input type="number" min="0" max="100000000" step="0.03" className="form-control form-control-sm" name="Precio" 
                                            value={this.state.form.Precio}/>
                                        </div>
                                        <div className="col-3">
                                            <label> Cantidad</label>
                                            <input type="number" min="0" max="100000000" step="0.03" className="form-control form-control-sm" name="Cantidad" 
                                            value={this.state.form.Cantidad}/>
                                        </div>
                                        <div className="col-6">
                                            <BotonAdd title="agregar item"/>
                                        </div>                        
                                    </div>   
                                    <div className="form-row">
                                        <ListItems/>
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
            
            </div>



        )
    }
}

export default OrdenCompraNueva;