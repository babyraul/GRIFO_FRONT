import React from 'react';
import SearchItem from './SearchItem'
import ListItems from './ListItems'
import { BotonAdd } from '../Plantillas/Botones';


class OrdenCompraNueva extends React.Component {
    constructor () {
        super();
        this.state={
            loading: false,
            error: null,
            data: [],
            id_SelectSearch:'',
            dataAlmacenes: [],
            form: {
                IdAlmacen: null
            }
        }
    }

    componentDidMount () {
        this.listaProductos();
        this.listaAlmacenes();
        // debugger;
    }

    handleChange_SelectSearch () {

    }

    handleChangeAlmacenes = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
        // console.log(e.target.name, e.target.value)
    };

    listaProductos = async () =>{
        this.setState({loading:true, error:null});
        try {
            // const response = await fetch(`/api/clientes/${this.state.buscar}`);
            debugger;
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
            debugger;
            const response = await fetch(`/api/almacenes/AlmacenBySucursal`,[]);
            const data = await response.json();
            this.setState({
                loading: false,
                dataAlmacenes: data,
            });
            console.log(this.state.dataAlmacenes.results);
        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    render () {
        return(
            <div>
                <div className="d-flex flex-column">
                    <div className="p-2">
                        Informacion Cabecera
                        <form>
                            <div className="form-row">
                                <div className="col-5">
                                    <label> Nro RUC</label>
                                    <div className="input-group mb-3">
                                        <input name="Ruc" className="form-control" onChange={this.props.onChange} type="text" />
                                        <div className="input-group-append">
                                            <button type="submit" className="btn btn-outline-secondary">
                                                RUC
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-7">
                                    <label> Proveedor</label>
                                    <input type="text" className="form-control" placeholder="Last name"/>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="col-4">
                                    <label>Fecha de Emisión</label>
                                    <input name="FechaDeEmision" className="form-control" type="date"  />
                                </div>
                                <div className="col-4">
                                    <label>Fecha de Entrega</label>
                                    <input name="FechaDeEmision"  className="form-control" type="date"  />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="col-8">
                                    <label>Almacén</label>
                                    <select  
                                            className="form-control" 
                                            aria-haspopup="true" 
                                            name="IdAlmacen" 
                                            value={this.state.form.IdAlmacen} onChange={this.handleChangeAlmacenes}
                                            >
                                                {/* {
                                                    this.state.dataAlmacenes[0].results.map((obj) => {
                                                        return <option key={obj.IdAlmacen} value={obj.IdAlmacen}>{obj.Nombre}</option> 
                                                    })
                                                } */}
                                                
                                    </select>
                                </div>
                            </div>
                        </form>
                    </div>
                    
                    <div className="p-2">
                        Buscar y Agregar Item
                        <SearchItem 
                            data_SelectSearch={this.state.data} 
                            handleChange_SelectSearch={this.handleChange_SelectSearch} 
                            id_SelectSearch={this.state.id_SelectSearch} 
                        />
                        <BotonAdd
                        title='agregar producto'></BotonAdd>
                    </div>
                    
                    <div className="p-2">
                        Lista de Items
                        <ListItems/>
                    </div>
                    
                    <div className="p-2">
                        Aqui va el footer
                    </div>
                </div>


            </div>
        )
    }
}

export default OrdenCompraNueva;