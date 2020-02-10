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
            id_SelectSearch:''
        }
    }

    componentDidMount () {
        this.listaProductos();
        // debugger;
    }

    handleChange_SelectSearch () {

    }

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
                                        <input onChange={this.props.onChange} className="form-control" type="text" name ="Ruc" 
                                        />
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